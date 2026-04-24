import FotoLogin from '../../assets/login/Generic-avatar.svg'
import ContainerInput from './components/ContainerInput'

const Login = () => {

  return (
    <div className='bg-blue'>
        <div className='h-[100dvh] flex justify-center items-center px-[18px]'>
            <div className='flex flex-col items-center w-full md:w-[600px]'>
                <div className='translate-y-[50px]'>
                    <img src={FotoLogin} alt="Avatar Login" />
                </div>
                <div className='bg-gray/20 rounded-[20px] w-full h-[500px] flex justify-center items-center px-[18px]'>
                    <form className='w-full' action="">
                        <ContainerInput />
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login
