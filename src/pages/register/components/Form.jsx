import ContainerForm from "./ContainerForm"
import Button from "../../../components/button/Index"

const Form = ({childen}) => {
  return (
    <div className='w-full'>
        <form className='w-full flex flex-col gap-[70px]'>
            <ContainerForm />
            <div className='flex justify-center lg:justify-start'>
              <Button text="Enviar"/>
            </div>
        </form>
    </div>
  )
}

export default Form
