import { getImageUrl, PLACEHOLDER_IMAGE } from "../services/apiClient.js";

// Ako slika ne postoji, prikazuje se placeholder sa API-ja
function ProductImage({ image, productId, alt, className }) {
  return (
    <img
      className={className}
      src={getImageUrl(image, productId)}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== PLACEHOLDER_IMAGE) {
          e.currentTarget.src = PLACEHOLDER_IMAGE;
        }
      }}
    />
  );
}

export default ProductImage;
