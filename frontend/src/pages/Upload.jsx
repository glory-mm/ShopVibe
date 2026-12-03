function Upload() {

    const handleSubmit = async (e) => {

        e.preventDefault();

    const formData = new FormData(e.target);

    const response = await fetch('http://127.0.0.1:8000/upload/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    });

    const result = await response.json();

    alert(result.message);
    e.target.reset();

    };


    return (
        <div>
            <h1>Upload Products</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit aspernatur voluptatem aut possimus dolorem dolore asperiores commodi enim, iure et saepe perspiciatis tenetur fugit. Omnis totam nesciunt numquam sed vero.
            Dignissimos rem dolorum maxime culpa molestiae, eum incidunt ullam ab porro unde. Recusandae rerum facere incidunt atque debitis necessitatibus harum error animi. Consectetur temporibus voluptatum asperiores quo omnis recusandae repellendus.</p>

            <form section="upload" className="upload-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="productName" className="form-label">
                        Product Name
                    </label>
                    <input
                        type="text"
                        id="productName"
                        name="productName"
                        className="form-control"
                        placeholder="Enter product name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="quantity" className="form-label">
                        Quantity
                    </label>
                    <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        className="form-control"
                        placeholder="Enter quantity"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price" className="form-label">
                        Price
                    </label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        className="form-control"
                        placeholder="e.g $19.99"
                        required
                    />

                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        className="form-control"
                        placeholder="Enter product description"
                        rows="4"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Upload Product
                </button>




            </form>
            </div>
        
    );

}


export default Upload;