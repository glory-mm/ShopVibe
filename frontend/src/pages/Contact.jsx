
import './contact.css';

function Contact() {
return (
    <div className="contact-page">

      {/* Page Heading */}
    <div className="contact-heading text-center mb-4">
        <h1 className="fw-bold text-primary">Contact Us</h1>
        <p className="text-muted">
        If you have any questions or inquiries, please feel free
        to reach out to us.
        </p>
    </div>

      {/* Contact Table */}
    <div className="card border-0 shadow-sm">
        <div className="card-header bg-primary text-white py-3">
        <h5 className="mb-0 fw-semibold">Contact Information</h5>
        </div>

        <div className="card-body p-0">
        <div className="table-responsive">
            <table className="table table-hover table-striped table-bordered align-middle mb-0">

            <thead className="table-primary">
                <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Address</th>
                <th scope="col">Message</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                <td>John Doe</td>
                <td>john@gmail.com</td>
                <td>+1 123-456-7890</td>
                <td>123 Main St, City, Country</td>
                <td>Hello, I have a question about your products.</td>
                </tr>

                <tr>
                <td>Jane Smith</td>
                <td>smith@gmail.com</td>
                <td>+1 987-654-3210</td>
                <td>456 Elm St, City, Country</td>
                <td>I would like to inquire about your services.</td>
                </tr>

                <tr>
                <td>Michael Johnson</td>
                <td>michael@gmail.com</td>
                <td>+1 555-123-4567</td>
                <td>789 Oak St, City, Country</td>
                <td>Can you provide more information about your pricing?</td>
                </tr>

                <tr>
                <td>Emily Davis</td>
                <td>emily@gmail.com</td>
                <td>+1 111-222-3333</td>
                <td>321 Pine St, City, Country</td>
                <td>I am interested in collaborating with your company.</td>
                </tr>

                <tr>
                <td>Mary Wilson</td>
                <td>wison@gmail.com</td>
                <td>+1 444-555-6666</td>
                <td>654 Cedar St, City, Country</td>
                <td>
                    I would like to schedule a meeting to discuss
                    potential partnership opportunities.
                </td>
                </tr>
            </tbody>

            </table>
        </div>
        </div>
    </div>

      {/* Contact Footer */}
    <div className="text-center mt-4">
        <p className="text-muted">
        Thank you for getting in touch with us.
        </p>
    </div>

    </div>
);
}

export default Contact;
