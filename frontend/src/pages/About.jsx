
function About() {

    return (
        <div className="about-page">

            <style>
                {`
                    .about-page {
                        padding: 30px;
                        background-color: #ffffff;
                        border-radius: 12px;
                    }

                    .about-page h1 {
                        color: #0d6efd;
                        font-weight: bold;
                        font-size: 32px;
                        margin-bottom: 20px;
                        border-bottom: 3px solid #0d6efd;
                        padding-bottom: 10px;
                        display: inline-block;
                    }

                    .about-page p {
                        color: #495057;
                        font-size: 16px;
                        line-height: 1.8;
                        text-align: justify;
                        margin-bottom: 15px;
                    }

                    .about-page .welcome-text {
                        font-size: 18px;
                        font-weight: 600;
                        color: #212529;
                    }

                    .about-page img {
                        width: 300px;
                        height: 200px;
                        object-fit: cover;
                        border-radius: 12px;
                        margin-top: 15px;
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                        transition: transform 0.3s ease;
                    }

                    .about-page img:hover {
                        transform: scale(1.05);
                    }

                    @media (max-width: 576px) {
                        .about-page {
                            padding: 15px;
                        }

                        .about-page h1 {
                            font-size: 26px;
                        }

                        .about-page img {
                            width: 100%;
                            height: auto;
                        }
                    }
                `}
            </style>

            <h1>About Us</h1>

            <p className="welcome-text">
                Welcome to our about page!
            </p>

            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Atque officiis, totam quis optio, mollitia beatae quos
                similique, libero quibusdam recusandae aliquam alias
                dolorum dolorem repellendus tenetur eius quia consectetur ab!

                Labore, officia magni deleniti enim sint iusto minus illo
                eligendi necessitatibus hic quisquam consequatur in nisi
                expedita excepturi amet earum sunt, harum impedit unde,
                molestiae delectus. Repellendus tenetur amet eos.
            </p>

            <div className="text-center">
                <img
                    src="/images/perfume2.png"
                    alt="Perfume collection"
                    className="img-fluid"
                />
            </div>

        </div>
    );
}

export default About;
