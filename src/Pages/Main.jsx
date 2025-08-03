import 'bootstrap/dist/css/bootstrap.min.css';
import PictureComponent from '../Components/Picture-Component';
import Navbar from '../Components/NavBar';
import '../CSS/Main.css';
import DescriptionComponent from '../Components/Description-Component';
import SkillsComponent from '../Components/Skill-Component';

function Main() {
  return (
    <div>
      <Navbar />
      <div className="main-content-container">
        <PictureComponent />
        <div className="description-wrapper">
          <DescriptionComponent />
          <SkillsComponent />
        </div>
      </div>
    </div>
  );
}

export default Main;
