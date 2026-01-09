import { connect } from "react-redux"
import NoteItem from "../NoteItem"
import NoteForm from "../NoteForm"
// import style from './NoteItem.module.css'
import { useState } from "react"

function NoteList({notes}){
    const [editingNoteId,setEditingNoteId] = useState(null)

    return(
        <div >
            <NoteForm editingNoteId = {editingNoteId} setEditingNoteId={setEditingNoteId} />
            {notes.map(note => (
                <NoteItem key={note.id}
                note={note} setEditingNoteId={setEditingNoteId}/>
            ))}
        </div>
    )
}

const mapStateToProps = (state) => ({
    notes: state
})

export default connect (mapStateToProps)(NoteList)