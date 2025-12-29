import { useEffect, useRef, useState } from "react";
import { Maximize, RotateCcw, Play, Pause, Loader2, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ModelViewerProps {
  modelUrl: string | null | undefined;
  title?: string;
}

export function ModelViewer({ modelUrl, title = "3D Model" }: ModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!modelUrl || !containerRef.current) return;

    const loadModel = async () => {
      setIsLoading(true);
      try {
        const THREE = await import("three");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");

        const container = containerRef.current;
        if (!container) return;

        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1a1a1a);

        const camera = new THREE.PerspectiveCamera(
          45,
          container.clientWidth / container.clientHeight,
          0.1,
          1000
        );
        camera.position.set(0, 1, 3);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.shadowMap.enabled = true;
        container.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.autoRotate = autoRotate;
        controls.autoRotateSpeed = 1;

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        scene.add(directionalLight);

        const loader = new GLTFLoader();
        loader.load(
          modelUrl,
          (gltf) => {
            const model = gltf.scene;
            
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            model.position.sub(center);
            
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 2 / maxDim;
            model.scale.setScalar(scale);

            scene.add(model);
            setIsLoading(false);
          },
          undefined,
          (error) => {
            console.error("Error loading model:", error);
            setIsLoading(false);
          }
        );

        const animate = () => {
          requestAnimationFrame(animate);
          controls.update();
          renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
          if (!container) return;
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        };
        window.addEventListener("resize", handleResize);

        return () => {
          window.removeEventListener("resize", handleResize);
          renderer.dispose();
        };
      } catch (error) {
        console.error("Error initializing 3D viewer:", error);
        setIsLoading(false);
      }
    };

    loadModel();
  }, [modelUrl, autoRotate]);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.parentElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  if (!modelUrl) {
    return (
      <Card className="aspect-video flex items-center justify-center bg-muted/50" data-testid="model-viewer-empty">
        <div className="text-center text-muted-foreground">
          <Box className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No 3D model available</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden" data-testid="model-viewer">
      <div className="aspect-video relative bg-[#1a1a1a]">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              <p className="text-sm text-muted-foreground mt-2">Loading 3D model...</p>
            </div>
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
        
        <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
          <Button
            variant="secondary"
            size="sm"
            className="bg-background/80 backdrop-blur-sm"
            onClick={() => setAutoRotate(!autoRotate)}
            data-testid="button-toggle-rotate"
          >
            {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="bg-background/80 backdrop-blur-sm"
            onClick={toggleFullscreen}
            data-testid="button-fullscreen"
          >
            <Maximize className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="p-3 border-t border-border bg-card">
        <p className="text-sm text-muted-foreground">
          Drag to rotate • Scroll to zoom • Right-click to pan
        </p>
      </div>
    </Card>
  );
}
