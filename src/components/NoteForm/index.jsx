import { useEffect, useState } from 'react'
import style from './NoteForm.module.css'
import { connect } from 'react-redux'
import {addNote, updateNote} from '../../redux/actions/noteActions.js'

function NoteForm({addNote, updateNote,editingNote, setEditingNoteId }){
    const [note,setNote] = useState({title:'', content: ''})

    useEffect(() => {
     if(editingNote){
        setNote(editingNote)
     } else{
        setNote({title:'', content: ''})
     }
    }, [editingNote])

    const handleChange = (event) => {
        const {name,value} = event.target 
        setNote((prevNote) => ({
            ...prevNote,
            [name]: value
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if(editingNote){
            updateNote(editingNote.id, note) 
            setEditingNoteId(null)
        }else{
            addNote({...note, id: Date.now()})
        }
        // setNote({title: '', content: ''})
    }

    return(
        <form onSubmit={handleSubmit} className={style.noteForm}>
            <input 
            type="text"  
            name='title' 
            placeholder='insert title' 
            value={note.title}
            onChange={handleChange} 
            required/>

            <textarea 
            name='content'
            placeholder='insert content'
            value={note.content}
            onChange={handleChange} 
            required></textarea>

            <button type='submit'>{editingNote ? 'Update' : 'Add content'}</button>
        </form>
    )
}

const mapStateToProps = (state, ownProps) => ({
    editingNote: state.find((note) => note.id === ownProps.editingNoteId)
})

const mapDispatchToProps = {
    addNote,
    updateNote,
}//short version


// const mapDispatchToProps = (dispatch) => ({
//     addNote: data => {
//         dispatch(addNote(data))
//         updateNote: data => dispatch(updateNote(data))
// }
// })//long version


export default connect(mapStateToProps,mapDispatchToProps)(NoteForm)