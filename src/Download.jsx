export default function Download (props) {
    return (<>
        <a href={props.Url} download="qrcode-download">
            <button>Download</button>
          </a>
    </>)
}