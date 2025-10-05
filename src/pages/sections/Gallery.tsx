import { useState } from "react";
import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";
import { VideoPlayer } from "../../components/VideoPlayer";

export const Gallery = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  return (
    <div
      className="w-100 geokapti-website d-flex flex-column align-items-center"
    >
      <section className="text-center d-flex flex-column" style={{width: '50rem'}} id="home">
        <Image src="/images/border-1.gif"/>
        <Button variant="light">
            <a href="https://youtu.be/hyplOsv1olk?si=s1nHNS5wSbH6Sntd">YouTube Link</a>
        </Button>
      </section>

      <section className="text-center d-flex flex-column" style={{width: '50rem'}} id="home">
        <Image src="/images/border-2.gif"/>
        <Button variant="light">
            <a href="https://youtu.be/ZLTB7Y9Y2jQ?si=Gx3iobT3SUDC57QO">YouTube Link</a>
        </Button>
      </section>

      <section className="text-center d-flex flex-column" style={{width: '50rem'}} id="home">
        <Image src="/images/border-3.gif"/>
        <Button variant="light">
            <a href="https://youtu.be/8CpKw4pdOvc?si=xtKVOACHi92kqBKm">YouTube Link</a>
        </Button>
      </section>

      <footer className="footer w-100">
        <div className="d-flex justify-content-around align-items-center flex-wrap">
          <div className="footer-logo">
            <div className="logo-text">
              <Image src="/images/logo.svg" className="w-100" />
            </div>
          </div>

          <div className="d-flex flex-column gap-3 align-items-center">
            <div className="social-links">
              <Button href="#" className="social-icon">
                <Image src="/icons/facebook.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/instagram.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/youtube.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/gmail.svg" />
              </Button>
            </div>
            <p className="copyright">
              <strong>Wall-E Space</strong> Development
            </p>
          </div>

          <div className="social-links">
            <Image src="/icons/logo-nasa.svg" style={{ width: "80px" }} />
          </div>
        </div>
      </footer>
    </div>
  );
};
