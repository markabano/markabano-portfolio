import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useAnimation,
  useReducedMotion,
} from "framer-motion";

const edgeFade =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

const RollingGallery = ({
  autoplay = false,
  pauseOnHover = false,
  images = [],
}) => {
  const [isSmall, setIsSmall] = useState(
    typeof window !== "undefined" && window.innerWidth <= 640
  );
  const [aspectRatios, setAspectRatios] = useState({}); // per-image aspect ratio
  const prefersReducedMotion = useReducedMotion();
  const shouldSpin = autoplay && !prefersReducedMotion;

  useEffect(() => {
    const handleResize = () => setIsSmall(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const faceCount = images.length;
  const cylinderWidth = 1800;
  const faceWidth = faceCount ? cylinderWidth / faceCount : 0;
  const radius = cylinderWidth / (2 * Math.PI);

  // Card size follows the face width so neighbours never overlap
  const cardWidth = Math.min(faceWidth - 16, 260);

  const dragFactor = 0.05;
  const rotation = useMotionValue(0);
  const controls = useAnimation();

  const startInfiniteSpin = (startAngle) => {
    controls.start({
      rotateY: [startAngle, startAngle - 360],
      transition: { duration: 20, ease: "linear", repeat: Infinity },
    });
  };

  useEffect(() => {
    if (isSmall) return;
    if (shouldSpin) startInfiniteSpin(rotation.get());
    else controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldSpin, isSmall]);

  const handleUpdate = (latest) => {
    if (typeof latest.rotateY === "number") rotation.set(latest.rotateY);
  };

  const handleDrag = (_, info) => {
    controls.stop();
    rotation.set(rotation.get() + info.offset.x * dragFactor);
  };

  const handleDragEnd = (_, info) => {
    const finalAngle = rotation.get() + info.velocity.x * dragFactor;
    rotation.set(finalAngle);
    if (shouldSpin) startInfiniteSpin(finalAngle);
  };

  const handleMouseEnter = () => {
    if (shouldSpin && pauseOnHover) controls.stop();
  };
  const handleMouseLeave = () => {
    if (shouldSpin && pauseOnHover) startInfiniteSpin(rotation.get());
  };

  const handleImageLoad = (e, index) => {
    const { naturalWidth, naturalHeight } = e.target;
    setAspectRatios((prev) => ({
      ...prev,
      [index]: naturalWidth / naturalHeight,
    }));
  };

  if (faceCount === 0) return null;

  // Phones: a simple swipeable row is easier to use than a 3D ring
  if (isSmall) {
    return (
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((url, i) => (
          <img
            key={url}
            src={url}
            alt={`Project screenshot ${i + 1}`}
            loading="lazy"
            className="h-72 w-auto max-w-[80vw] shrink-0 snap-center rounded-2xl border border-white/15 object-cover shadow-lg"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative h-[400px] w-full min-w-0 overflow-hidden"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      {/* Absolutely positioned so the wide cylinder never stretches the page */}
      <div className="absolute inset-0 flex items-center justify-center [perspective:1000px] [transform-style:preserve-3d]">
        <motion.div
          drag="x"
          dragElastic={0}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          animate={controls}
          onUpdate={handleUpdate}
          style={{
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          className="flex min-h-[200px] shrink-0 cursor-grab items-center justify-center active:cursor-grabbing"
        >
          {images.map((url, i) => {
            const ratio = aspectRatios[i] || 0.7; // assume portrait until loaded
            const isLandscape = ratio > 1;
            const height = isLandscape ? cardWidth / ratio : cardWidth * 1.45;

            return (
              <div
                key={url}
                className="absolute flex items-center justify-center [backface-visibility:hidden]"
                style={{
                  width: `${faceWidth}px`,
                  transform: `rotateY(${(360 / faceCount) * i}deg) translateZ(${radius}px)`,
                }}
              >
                <img
                  src={url}
                  alt={`Project screenshot ${i + 1}`}
                  loading="lazy"
                  draggable={false}
                  onLoad={(e) => handleImageLoad(e, i)}
                  style={{ width: cardWidth, height }}
                  className="pointer-events-none rounded-2xl border border-white/15 object-cover shadow-lg"
                />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default RollingGallery;
