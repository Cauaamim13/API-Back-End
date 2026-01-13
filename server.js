import express from "express"
import cors from "cors" 
import "dotenv/config";
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export { prisma }

const app = express()
app.use(express.json())
app.use(cors())


app.post('/usuarios', async (req, res)=> {
    try {
        const user = await prisma.user.create({
            data:  {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })
        res.status(201).json(user)
    } catch (error) {
        if (error.code === 'P2002') {
            res.status(400).json({ error: 'Email já existe' })
        } else {
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }
})

app.put('/usuarios/:id', async (req, res)=>{
    console.log('ID recebido:', req.params.id)
    try {
        const user = await prisma.user.update({
            where: {
                id: req.params.id
            },
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })
        res.status(200).json(user)
    } catch (error) {
        console.log('Erro:', error.code, error.message)
        if (error.code === 'P2025') {
            res.status(404).json({ error: 'Usuário não encontrado' })
        } else {
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }
})

app.get('/usuarios', async (req, res) => {

    let users = []

    if (req.query && (req.query.name || req.query.email || req.query.age)) {
        users = await prisma.user.findMany({
            where: {
                name: req.query.name,
                email: req.query.email,
                age: req.query.age,
            }
    }) 
    } else {
        users = await prisma.user.findMany()
    }
     res.status(200).json(users)

})

app.delete('/usuarios/:id', async(req, res) =>{
    console.log('ID recebido para delete:', req.params.id)
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id,
            }
        })
        res.status(200).json({ message: 'Usuário deletado com sucesso' })
    } catch (error) {
        console.log('Erro no delete:', error.code, error.message)
        if (error.code === 'P2025') {
            res.status(404).json({ error: 'Usuário não encontrado' })
        } else {
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }
})


app.listen(3000)

/* criar uma API de usuários

    - Criar um usuário 
    - Listar usuários
    - editar usuários
    - deletar usuários

    Caua_Pereira


*/