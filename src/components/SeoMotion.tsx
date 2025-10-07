import React, { JSX, useEffect, useState, forwardRef } from "react";
import { motion } from "framer-motion";

function SeoMotionFactory<Tag extends keyof JSX.IntrinsicElements>(tag: Tag) {
  type Props = JSX.IntrinsicElements[Tag];

  const Component = forwardRef<HTMLElement, Props & { children?: React.ReactNode }>(
    ({ children, ...props }, ref) => {
      const [hydrated, setHydrated] = useState(false);

      useEffect(() => {
        setHydrated(true);
      }, []);

      // TypeScript-safe cast: motion[tag] can be any motion HTML element
      const MotionComponent =
        (hydrated ? ((motion as unknown) as Record<string, React.ElementType>)[tag]  : tag) as React.ElementType;
      return (
        <MotionComponent ref={ref} {...props}>
          {children}
        </MotionComponent>
      );
    }
  );

  Component.displayName = `SeoMotion(${tag})`;
  return Component;
}

export const seomotion: Record<string, React.ComponentType<any>> = new Proxy(
  {},
  {
    get: (_, tag: string) => SeoMotionFactory(tag as keyof JSX.IntrinsicElements),
  }
);
