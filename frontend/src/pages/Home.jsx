
function Home() {
    return (
        <div className="home-page">

            {/* Internal CSS */}
            <style>
                {`
                    .home-page {
                        padding: 25px;
                        background-color: #ffffff;
                        border-radius: 12px;
                    }

                    .home-page .welcome-heading {
                        color: #0d6efd;
                        font-size: 32px;
                        font-weight: bold;
                        text-align: center;
                        margin-bottom: 15px;
                    }

                    .home-page .intro-text {
                        color: #495057;
                        font-size: 17px;
                        line-height: 1.8;
                        text-align: justify;
                        margin-top: 25px;
                    }

                    .home-page .product-image {
                        width: 100%;
                        height: 220px;
                        object-fit: cover;
                        border-radius: 12px;
                        transition: transform 0.3s ease;
                    }

                    .home-page .product-image:hover {
                        transform: scale(1.04);
                    }

                    .home-page .image-card {
                        border: none;
                        overflow: hidden;
                        border-radius: 12px;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.12);
                        transition: transform 0.3s ease;
                    }

                    .home-page .image-card:hover {
                        transform: translateY(-5px);
                    }

                    .home-page .shop-btn {
                        padding: 12px 35px;
                        font-size: 16px;
                        font-weight: 600;
                        border-radius: 8px;
                    }

                    .home-page .shop-btn:hover {
                        background-color: #084298;
                    }

                    @media (max-width: 576px) {
                        .home-page {
                            padding: 15px;
                        }

                        .home-page .welcome-heading {
                            font-size: 26px;
                        }

                        .home-page .product-image {
                            height: 200px;
                        }
                    }
                `}
            </style>

            {/* Welcome Section */}
            <div className="text-center mb-4">
                <h1 className="welcome-heading">
                    Welcome to ShopVibe
                </h1>

                <p className="text-muted">
                    Discover quality products and enjoy an amazing shopping experience.
                </p>
            </div>

            {/* Product Images */}
            <div className="row g-4">

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card image-card h-100">
                        <img
                            src="/images/perfume2.png"
                            alt="Perfume collection"
                            className="product-image"
                        />
                        <div className="card-body text-center">
                            <h6 className="fw-bold">Premium Perfume</h6>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card image-card h-100">
                        <img
                            src="/images/perfume1.png"
                            alt="Perfume product"
                            className="product-image"
                        />
                        <div className="card-body text-center">
                            <h6 className="fw-bold">Luxury Perfume</h6>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card image-card h-100">
                        <img
                            src="/images/handcream.png"
                            alt="Hand cream"
                            className="product-image"
                        />
                        <div className="card-body text-center">
                            <h6 className="fw-bold">Hand Cream</h6>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card image-card h-100">
                        <img
                            src="/images/image.png"
                            alt="Beauty product"
                            className="product-image"
                        />
                        <div className="card-body text-center">
                            <h6 className="fw-bold">Beauty Collection</h6>
                        </div>
                    </div>
                </div>

            </div>

            {/* Description */}
            <div className="intro-text">
                <p>
                    Welcome to ShopVibe, your destination for quality beauty
                    and personal care products. We offer a variety of products
                    designed to make you look good and feel confident.

                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Hic voluptatum saepe quisquam delectus. Libero, provident
                    laboriosam tenetur nam quas enim optio soluta esse.
                    Ullam a quod eum, quam ipsum quis!
                </p>
            </div>

            {/* Shop Button */}
            <div className="text-center mt-4">
                <button className="btn btn-primary shop-btn shadow-sm">
                    Shop Now
                </button>
            </div>

        </div>
    );
}

export default Home;
