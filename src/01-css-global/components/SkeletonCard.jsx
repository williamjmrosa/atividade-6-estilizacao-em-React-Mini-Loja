// Este componente não tem lógica, é apenas visual
export default function SkeletonCard() {
    return (
        <div className="product-card skeleton-card">
            <div className="skeleton skeleton-image"></div>
            <div className="product-info">
                <div className="skeleton skeleton-title"></div>
                <div className="skeleton skeleton-description"></div>
                <div className="skeleton skeleton-price"></div>
                <div className="skeleton skeleton-button"></div>
            </div>
        </div>
    );
}