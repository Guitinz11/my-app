export default function Lista() {
let frutas = ['maçã', 'banana', 'laranja', 'uva','kiwi','morango' ];
let alunos =[
    {
        nome: 'João',
        turma: '2º ano'
    },
    {
        nome: 'Maria',
    turma: '3º ano'
},
{
    nome: 'Pedro',
    turma: '1º ano'
}
]
return (
    <>
    <h1>Lista</h1>
    <ol type ="I">
    {frutas.map((fruta, index) => (
        <li key={index}>{fruta}</li>
    ))}
    </ol>

    <ol type="A">
       {alunos.map((aluno, index) => (
        <li key={index}>{aluno.nome} - {aluno.turma}</li>
       ))}
       
       </ol>
    </>
)
}