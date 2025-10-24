export default function Header (props) {

    return (
        <>
            <h1>QR Code Generator</h1>
            <form action={props.handleSubmit}>
                <input type="text" name="value" id="" placeholder="Enter Text Here" required/>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}