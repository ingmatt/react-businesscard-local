
import pic from "../assets/pic.webp"

function Info() {
  return (
    <main>
      <div className="photo-container">
        <img src={pic} alt="picture of Laura Smith" className="photo"/>
      </div>
      <div className="container">
        <h1 className="name">Laura Smith</h1>
        <p className="job">Frontend Developer</p>
        <p className="text">laurasmith.website</p>
        <div className="btn-container">
          <button className="email-btn">Email</button>
          <button className="linkedin-btn">LinkedIn</button>
        </div>
      </div>
    </main>
  )
}

export default Info