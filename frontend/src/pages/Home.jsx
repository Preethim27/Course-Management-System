import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Course Management System</h1>

          <p className="lead mt-3">
            Learn Web Development, AI, Cloud Computing and much more.
          </p>

          <Link to="/courses" className="btn btn-light btn-lg mt-3">
            Browse Courses
          </Link>
        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center mb-5">Why Choose Us?</h2>

        <div className="row">
          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h3>📚</h3>

                <h5>100+ Courses</h5>

                <p>Frontend, Backend, AI, Cloud, Mobile Apps</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h3>👨‍🏫</h3>

                <h5>Expert Trainers</h5>

                <p>Industry professionals with real experience.</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h3>💻</h3>

                <h5>Online Learning</h5>

                <p>Study anytime from anywhere.</p>
                <br />
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h3>🏆</h3>

                <h5>Certificate</h5>

                <p>Earn certificate after completion.</p>
                <br />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
