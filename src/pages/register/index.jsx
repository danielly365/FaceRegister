import Layout from '../../layout/Layout'
import Form from './components/Form'

const Register = () => {
  return (
    <Layout>
      <div className='px-[18px] pt-[20px] lg:pt-[90px] h-[100dvh] lg:pl-[300px]'>
        <p className='font-normal lg:text-[24px]'>Olá <b className='font-bold'>seja bem-vindo(a)!</b></p>
        <div className='flex flex-col gap-[30px] lg:gap-[50px] justify-center items-center pt-[120px] lg:pt-[80px] lg:w-[630px] xl:w-[800px]'>
          <div className='w-full'>
            <p className='font-normal text-center lg:text-start'>Preencha os dados abaixo para cadastrar o usuário no sistema.</p>
          </div>
          <Form/>
        </div>
      </div>
    </Layout>
  )
}

export default Register