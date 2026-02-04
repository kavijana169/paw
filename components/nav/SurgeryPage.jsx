import React, { useEffect, useState  } from "react";
import { useSelector } from "react-redux";
import { selectSurgeryData } from "../../redexx/surgerySlice";
import "./SurgeryPage.css";
import AOS from "aos";
import "aos/dist/aos.css";

const SurgeryPage = () => {
  const { hero, dogSurgeryImages, catSurgeryImages, doctors } =
    useSelector(selectSurgeryData);

const [openDogId, setOpenDogId] = useState(null);
const [openCatId, setOpenCatId] = useState(null);


useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);


const SurgeryCards = ({ list, openId, setOpenId }) => (
  <div className="image-list">
    {list.map((item) => {
      const isOpen = openId === item.id;

      return (
        <div key={item.id} className="image-card">
          <img src={item.image} alt={item.name} />

          {/* TITLE + BUTTON SAME LINE */}
          <div className="title-row ">
            <h4>{item.name}</h4>
            <button
              className="more-btn small"
              onClick={() =>
                setOpenId(isOpen ? null : item.id)
              }
            >
              {isOpen ? "Hide" : "More"}
            </button>
          </div>

          {/* DETAILS JUST BELOW TITLE */}
          {isOpen && (
            <p className="details-text">{item.details}</p>
          )}
        </div>
      );
    })}
  </div>
);


  return (
    <div className="surgery-page">
    
      {/* HERO */}
      <div
        className="surgery-hero"
        style={{ backgroundImage: `url(${hero.image})` }} data-aos="fade-in"
      >
        <div className="hero-content">
          <h1>{hero.title}</h1>
          <p className="p">{hero.description}</p>
        </div>
      </div>



{/* DOG SURGERY SECTION */}
<div className="surgery-section" data-aos="fade-up">

 <section>
  <h2 className="dc"  >Dog Surgey</h2>
  <div className="image-list" data-aos="fade-up">
    {dogSurgeryImages.map((item) => (
      <div key={item.id} className="image-card di">
        <img src={item.image} alt={item.name} />

        <div className="title-row">
          <h4>{item.name}</h4>
          <button
            className="more-btn small"
            onClick={() =>
              setOpenDogId(openDogId === item.id ? null : item.id)
            }
          >
            {openDogId === item.id ? "Hide" : "More"}
          </button>
        </div>

        {openDogId === item.id && (
          <p className="details-text">{item.details}</p>
        )}
      </div>
    ))}
</div>

</section>


{/* CAT SURGERY SECTION */}
<div className="surgery-section" data-aos="fade-up">
  <h2 className="cs">Cat Surgery</h2>

  <div className="image-list" data-aos="fade-up">
    {catSurgeryImages.map((item) => (
      <div key={item.id} className="image-card ci">
        <img src={item.image} alt={item.name} />

        <div className="title-row">
          <h4>{item.name}</h4>
          <button
            className="more-btn small"
            onClick={() =>
              setOpenCatId(openCatId === item.id ? null : item.id)
            }
          >
            {openCatId === item.id ? "Hide" : "More"}
          </button>
        </div>

        {openCatId === item.id && (
          <p className="details-text">{item.details}</p>
        )}
      </div>
    ))}
  </div>
</div>


{/* DOCTORS SECTION */}
<h2 className="section-title ose" data-aos="fade-up">Our Surgery Experts</h2>

<div className="doctors-grid dg  " >
  {doctors.map((doc) => (
    <div key={doc.id} className="doctor-row " data-aos="fade-up">
      <img src={doc.image} alt={doc.name} className="doctor-img dg"  />

      <div className="doctor-text">
        <h4>{doc.name}</h4>
        <p>{doc.surgery}</p>
      </div>
    </div>
  ))}
</div>


    </div>
    </div>
  );
};

export default SurgeryPage;
