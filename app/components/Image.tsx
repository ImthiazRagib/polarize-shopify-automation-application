/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import noProductImage from "../assets/images/no-product.jpg";

type ProductImageProps = {
  title?: string;
  mainImage: string | undefined;
  className?: string;
};

const Image: React.FC<ProductImageProps> = ({
  title,
  mainImage,
  className,
}) => {
  const [imgSrc, setImgSrc] = useState<any>(mainImage ?? noProductImage);

  return (
    <div
      className={
        "aspect-square flex-shrink-0 w-12 h-12 relative rounded-md overflow-hidden " +
        (className ? " " + className : "")
      }
    >
      <img
        alt={`${title} not found`}
        src={imgSrc}
        className="object-cover rounded-sm size-full"
        sizes="48px"
        onError={() => setImgSrc(noProductImage)}
      />
    </div>
  );
};
export default Image;
