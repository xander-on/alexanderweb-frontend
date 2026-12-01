import { CvLogosTech }  from './CvLogosTech';
import { Button }       from '@/libraries/neo_brutalist/components/ui/button';
import { personalInfo } from '@/modules/cv/domain/data/personalInfo';
import { Link }         from 'react-router-dom';

export const CvPersonalInfo = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 mx-5 mb-8 justify-between"> 

      <div className="flex items-end md:w-1/2">
        <img
          width     = "130" 
          height    = "120" 
          src       = "https://res.cloudinary.com/du3rlnr85/image/upload/v1796158777/alexander_web/assets/qr-page_eygpmk.png" 
          alt       = ""
          className = "ml-4 hidden md:block"
        />

        <div className='ml-4'>

          <CvLogosTech />
          
          <Link 
            to={'https://alexanderweb.cloud/projects'} 
            target="_blank" 
            rel="noreferrer"
          > 
            <Button className='mt-2 w-full'>
              {'💼 Ver Portafolio'}
            </Button>
          </Link>
          
          <Link
            to={'https://alexanderweb.cloud/certificates'} 
            target="_blank" 
            rel="noreferrer"
          >
            <Button
              variant={'neutral'}
              className='mt-2 w-full'
            >
              {'📄 Ver Certificados'}
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row items-center gap-4">
        <div>
          <h5 className='mt-4'>{ personalInfo.name }</h5>
          <div>{ personalInfo.position }</div>

          <ul className='mt-2'>
            {
              personalInfo.info.map( info => {
                return (
                  <li key={info.label} style={{ fontSize: "15px" }}>
                    <a href={info.value} target="_blank" rel="noreferrer"> 
                      { info.label }
                    </a>
                  </li>
                )
              })
            }
          </ul>
        </div>

        <img 
          width="170" 
          height="170" 
          src={`https://res.cloudinary.com/du3rlnr85/image/upload/v1796084335/alexander_web/assets/avatar2027.png`} 
          alt="avatar alexander"
          className="rounded-full"
        />
      </div> 
        

    </div>
  );
}


