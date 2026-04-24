import Input from '../components/Input'
import Button from '../components/Button'
import AvatarLogin from '../../../assets/login/person.svg' 
import LockLogin from '../../../assets/login/Lock.svg'

const ContainerInput = () => {
  return (
    <div className='flex flex-col gap-[70px]'>
      <Input img={AvatarLogin} alt='Avatar Login' type='email' placeholder='Digite o seu e-mail' name='email' />
      <Input img={LockLogin} alt='Avatar Cadeado' type='password' placeholder='Digite sua senha' name='password' />
      <Button />
    </div>
  )
}

export default ContainerInput
