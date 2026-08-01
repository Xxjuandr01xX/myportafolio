import { MainLayout } from "./layout/MainLayout"
import 'bootstrap/dist/css/bootstrap.min.css';
import bg from './assets/triangles.png';

import SummaryPage from "./pages/SummaryPage";
import ProjectsPage from "./pages/ProjectsPage";
import AddicionalSkills from "./pages/AddicionalSkillsPage";

type appProps = {
  image_background?: string;
}

function App({ image_background = bg }: appProps) {


  const cssMainPro: React.CSSProperties = {
    backgroundImage: `url(${image_background})`,
    backgroundAttachment: 'fixed',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat'
  }

  return (
    <div className="container-fluid p-0 min-vh-100" style={cssMainPro}>
      <MainLayout>
        <div className="row clearfix d-flex justify-content-center" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className="col-md-10 bg-dark bg-opacity-50">
            <SummaryPage />
            <AddicionalSkills />
            <ProjectsPage />
          </div>
        </div>
      </MainLayout>
    </div>
  )


}

export default App
