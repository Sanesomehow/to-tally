"use client"

import { useEffect, useState } from "react";

export function ImageSlideshow({urls}: {urls: string[]}) {
    const [currIndex, setCurrIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if(!urls || urls.length === 0) return; 
        if(currIndex >= urls.length) setCurrIndex(0);

        const timer = setInterval(() => {
            setIsVisible(false); // Start fade out
            
            setTimeout(() => {
                setCurrIndex((prev) => (prev+1)%urls.length);
                setIsVisible(true); // Start fade in
            }, 500); // Half of transition duration
        }, 3000);

        return () => clearInterval(timer);
    }, [urls, currIndex]);

  return (
    <div
      data-sentry-element="Container"
      data-sentry-component="ImageSlideshow"
      data-sentry-source-file="index.tsx"
      className="sc-565b5199-0 dgsRER"
    >
      <span
        style={{
          boxSizing: "border-box",
          display: "inline-block",
          overflow: "hidden",
          width: "initial",
          height: "initial",
          background: "none",
          opacity: 1,
          border: "0px",
          margin: "0px",
          padding: "0px",
          position: "relative",
          maxWidth: "100%",
        }}
      >
        <span
          style={{
            boxSizing: "border-box",
            display: "block",
            width: "initial",
            height: "initial",
            background: "none",
            opacity: 1,
            border: "0px",
            margin: "0px",
            padding: "0px",
            maxWidth: "100%",
          }}
        >
          <img
            alt=""
            aria-hidden="true"
            src="data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%272700%27%20height=%271920%27/%3e"
            style={{
              display: "block",
              maxWidth: "100%",
              width: "initial",
              height: "initial",
              background: "none",
              opacity: 1,
              border: "0px",
              margin: "0px",
              padding: "0px",
            }}
          />
        </span>
        <img
          alt="Different customized forms"
          data-sentry-element="Image"
          data-sentry-source-file="index.tsx"
          src={urls[currIndex]}
          decoding="async"
          data-nimg="intrinsic"
          style={{
            position: "absolute",
            inset: "0px",
            boxSizing: "border-box",
            padding: "0px",
            border: "none",
            margin: "auto",
            display: "block",
            width: "0px",
            height: "0px",
            minWidth: "100%",
            maxWidth: "100%",
            minHeight: "100%",
            maxHeight: "100%",
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.6s ease-in-out",
          }}
        />
      </span>
    </div>
  );
}
