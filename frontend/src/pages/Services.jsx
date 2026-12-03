
function Services() {
    return (
        <div className="services-page">

            {/* Internal CSS */}
            <style>
                {`
                    .services-page {
                        padding: 30px;
                        background-color: #ffffff;
                        border-radius: 12px;
                    }

                    .services-page .services-heading {
                        color: #0d6efd;
                        font-size: 32px;
                        font-weight: bold;
                        margin-bottom: 15px;
                        text-align: center;
                    }

                    .services-page .services-description {
                        color: #495057;
                        font-size: 17px;
                        line-height: 1.8;
                        text-align: center;
                        margin-bottom: 35px;
                    }

                    .services-page .service-card {
                        border: none;
                        border-radius: 12px;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                        transition: all 0.3s ease;
                        height: 100%;
                    }

                    .services-page .service-card:hover {
                        transform: translateY(-6px);
                        box-shadow: 0 8px 20px rgba(0,0,0,0.15);
                    }

                    .services-page .service-icon {
                        font-size: 35px;
                        color: #0d6efd;
                        margin-bottom: 15px;
                    }

                    .services-page .service-card h5 {
                        color: #212529;
                        font-weight: bold;
                    }

                    .services-page .service-card p {
                        color: #6c757d;
                        font-size: 14px;
                        line-height: 1.6;
                    }

                    .services-page .services-footer {
                        background-color: #f1f5ff;
                        padding: 25px;
                        border-radius: 10px;
                        margin-top: 35px;
                    }

                    @media (max-width: 576px) {
                        .services-page {
                            padding: 15px;
                        }

                        .services-page .services-heading {
                            font-size: 26px;
                        }
                    }
                `}
            </style>

            {/* Heading */}
            <div className="text-center mb-4">
                <h1 className="services-heading">Our Services</h1>

                <p className="services-description">
                    We offer a wide range of services to meet your needs.
                    Our team is dedicated to providing top-notch solutions
                    for your business.
                </p>
            </div>

            {/* Services Cards */}
            <div className="row g-4">

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card service-card text-center p-4">
                        <div className="service-icon">
                            <i className="bi bi-code-slash"></i>
                        </div>

                        <h5>Web Development</h5>

                        <p>
                            We develop modern, responsive and user-friendly
                            websites to help your business grow.
                        </p>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card service-card text-center p-4">
                        <div className="service-icon">
                            <i className="bi bi-phone"></i>
                        </div>

                        <h5>Mobile App Development</h5>

                        <p>
                            We create mobile applications that provide
                            reliable and convenient user experiences.
                        </p>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card service-card text-center p-4">
                        <div className="service-icon">
                            <i className="bi bi-palette"></i>
                        </div>

                        <h5>UI/UX Design</h5>

                        <p>
                            We design attractive and easy-to-use interfaces
                            that improve customer satisfaction.
                        </p>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="card service-card text-center p-4">
                        <div className="service-icon">
                            <i className="bi bi-megaphone"></i>
                        </div>

                        <h5>Digital Marketing</h5>

                        <p>
                            We help businesses reach more customers through
                            effective digital marketing strategies.
                        </p>
                    </div>
                </div>

            </div>

            {/* Footer Section */}
            <div className="services-footer text-center">
                <h5 className="fw-bold text-primary">
                    Need Our Services?
                </h5>

                <p className="text-muted mb-3">
                    We are ready to help you achieve your goals.
                    Get in touch with our team today.
                </p>

                <button className="btn btn-primary px-4 py-2">
                    Get Started
                </button>
            </div>

        </div>
    );
}

export default Services;
