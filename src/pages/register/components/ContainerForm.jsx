import Input from "./Input"


const ContainerForm = () => {
    const input = [
        {
            type: 'text',
            name: 'nome',
            placeholder: 'Nome completo'
        },
        {
            type: 'email',
            name: 'nome',
            placeholder: 'E-mail'
        },
        {
            type: 'text',
            name: 'setor',
            placeholder: 'Digite o setor'
        },
        {
            type: 'text',
            name: 'cargo',
            placeholder: 'Digite o cargo'
        }
    ]
  return (
    <div className='flex flex-col gap-[30px]'>
      {
        input.map(({type, name, placeholder}) => 
            <Input type={type} name={name} placeholder={placeholder}/>
        )
      }
    </div>
  )
}

export default ContainerForm
