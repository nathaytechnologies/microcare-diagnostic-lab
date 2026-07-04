import "./Testimonials.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Sharma",
    review:
      "Excellent diagnostic services with accurate reports and friendly staff. Highly recommended!",
  },
  {
    name: "Priya Verma",
    review:
      "Very clean laboratory and fast report delivery. The home sample collection service is excellent.",
  },
  {
    name: "Amit Patel",
    review:
      "Professional staff and affordable health packages. Great experience at Microcare Diagnostic Lab.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">

      <div className="container">

        <span className="section-tag">
          TESTIMONIALS
        </span>

        <h2>What Our Patients Say</h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          autoplay={{
            delay: 3000,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>

              <div className="testimonial-card">

                <div className="stars">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <p>"{item.review}"</p>

                <h3>{item.name}</h3>

                <span>Verified Patient</span>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

export default Testimonials;