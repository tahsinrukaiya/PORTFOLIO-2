import auction_house from "../assets/auction-house.JPG";
import eCommerce from "../assets/ecom.JPG";
import holidayz from "../assets/holidaze.JPG";
import rainyday from "../assets/rainyday.JPG";
import museum from "../assets/museum.JPG";
import blog from "../assets/blog.JPG";
import gravid_info from "../assets/gravid_info.JPG";


export default function Cards() {
    return (
        <>
            <div className="row card-container mx-3 mt-5 mb-5">
                <h2 className="text-center mb-5 mt-5">My Projects</h2>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card">
                        <img src={gravid_info} className="card-img-top pt-3 px-3" style={{ height: "300px", objectFit: "contain" }} alt="Skjermbilder fra GravidInfo-prototypen"></img>
                        <h5 className="card-title px-3 mt-3">GravidInfo</h5>
                        <p className="project-detail px-3">
                            A mobile app prototype that helps people in Norway find reliable
                            information during pregnancy.
                        </p>
                        <div className="overlay">
                            <h5 className="card-title px-3">GravidInfo</h5>
                            <div className="px-3 pb-3">
                                <a className="link-dark" href="/gravidinfo.html">View case study
                                    <i className="fa-solid fa-arrow-right ms-2" aria-hidden="true"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card">
                        <img src={auction_house} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">Auction House</h5>
                        <p className="project-detail px-3">
                            A dynamic online platform where users can engage in buying and selling activities through an intuitive auction system.
                            This website provides a seamless and interactive experience for users to view, create, and bid on listings.
                            Each user has a personalized profile showcasing their credits, wins, and listings, enhancing their auction experience.
                        </p>
                        <div className="overlay">
                            <h5 className="card-title px-3">Auction House</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/tahsinrukaiya/SEMESTER-PROJECT-2"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://idyllic-pegasus-559e57.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card">
                        <img src={eCommerce} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">E-Commerce Shop</h5>
                        <p className="project-detail px-3">
                            An Online Shop, a modern, responsive eCommerce application powered
                            by React! This project brings together dynamic UI/UX design, seamless API integration, and intuitive navigation to deliver a delightful shopping experience.
                        </p>
                        <div className="overlay">
                            <h5 className="card-title px-3">E-Commerce Shop</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/tahsinrukaiya/eCom-website"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://ecomwebbyruk.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card mt-5">
                        <img src={holidayz} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">Holidayz Booking</h5>
                        <p className="project-detail px-3">An application designed for seamless accommodation booking experiences.
                            This project showcases both customer-facing and admin-facing functionalities,
                            catering to users who want to book holidays and venue managers who oversee
                            accommodations.</p>
                        <div className="overlay">
                            <h5 className="card-title px-3">Holidayz Booking</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/tahsinrukaiya/PROJECT-EXAM-2"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://holidayzruk.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card mt-5">
                        <img src={rainyday} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">Rainy Day</h5>
                        <p className="project-detail px-3">An online shop selling rain jackets of men and women. In this project
                            I have used HTML, CSS, JS and WP API. The data on the site is displayed
                            dynamically using WordPress API.</p>
                        <div className="overlay">
                            <h5 className="card-title px-3">Rainy Day</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/tahsinrukaiya/Rainy-Day-WPAPI.git"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://lambent-griffin-37df7f.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card mt-5">
                        <img src={museum} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">Science Museum</h5>
                        <p className="project-detail px-3">An online science museum for school going children.
                            This is a static web page.In this project I have used only basic HTML and CSS.</p>
                        <div className="overlay">
                            <h5 className="card-title px-3">Science Museum</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/tahsinrukaiya/SEMESTER-PROJECT-1.git"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://clinquant-unicorn-e464de.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card mt-5">
                        <img src={blog} className="card-img-top pt-3 px-3" alt="..."></img>
                        <h5 className="card-title px-3 mt-3">Travel Blog</h5>
                        <p className="project-detail px-3">An online travel blog for travel enthusiasts.In this project
                            I have used HTML, CSS, Vanilla JS and WP API. All the data
                            on the site displayed dynamically using WordPress API.</p>
                        <div className="overlay">
                            <h5 className="card-title px-3">Travel Blog</h5>
                            <div className="links mt-3 d-flex">
                                <h6>Github Link
                                    <a
                                        href="https://github.com/Noroff-FEU-Assignments/project-exam-1-tahsinrukaiya.git"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fa-brands fa-github px-5 mt-2"></i>
                                    </a></h6>
                                <h6>Live Site
                                    <a href="https://serene-kulfi-d123e4.netlify.app" target="_blank"
                                        rel="noopener noreferrer"><i className="fa-solid fa-link  px-5 mt-2"></i></a></h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}