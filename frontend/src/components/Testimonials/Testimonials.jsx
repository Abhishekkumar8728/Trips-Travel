import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import avatar1 from "../../assets/images/image1.jpg";
import avatar2 from "../../assets/images/image2.jpg";
import avatar3 from "../../assets/images/image3.jpg";


const Testimonials = () => {
  const testimonialsData = [
    {
      pic: avatar1,
      name: "Akash Kumar",
      description:
        "TripsTravel shows a strong understanding of full-stack development. The student has implemented MERN concepts effectively by integrating authentication, package management, and a recommendation module. The UI is smooth, and the functionality reflects real-world use cases. Excellent work.",
    },
    {
      pic: avatar2,
      name: "Abdul fater",
      description:
        "The website is simple to use. I can easily search destinations, compare packages, and book a trip without any confusion. The filters make it quick to find options within my budget. It feels like using a professional travel portal.",
    },
    {
      pic: avatar3,
      name: "Aarya Ratnam",
      description:
        "I've traveled with agencies, but TripsTravel stands out. The seamless planning, knowledgeable, and unique destinations set them apart. An incredible way to explore the world!",
    },
    {
      pic: avatar2,
      name: "Deepak",
      description:
        "TripsTravel made our dream vacation a reality. The carefully crafted itinerary, diverse activities, and genuine hospitality created an experience we'll cherish forever. Highly recommended!",
    },
    {
      pic: avatar1,
      name: "Harman",
      description:
        "A very well-designed MERN project. Backend APIs are structured properly, and MongoDB database management is impressive. The project follows a clean architecture and demonstrates strong knowledge of React components and Node.js server handling",
    },
  ];

  var settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 1000,
    swipeToSlide: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Slider {...settings}>
      {testimonialsData.map((data, index) => (
        <div className=" py-4 px-6">
          <p>{data.description}</p>
          <div className="flex items-center gap-4 mt-8">
            <div className="w-[75px] h-[55px] rounded-md overflow-hidden">
              <img
                src={data.pic}
                className="w-full h-full object-cover rounded-2"
                alt=""
              />
            </div>
            <div>
              <div>
                <h5 className="mb-0 mt-3">{data.name}</h5>
                <p className="text-GrayColor">Customer</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default Testimonials;
