const supabase = require('../db/supabase');

//Get all books 

const getBooks = async(req,res) =>{
    const {status, genre, sort, order, search} = req.query;
     let query = await supabase.from('books').select('*');

     //Filtering
     
     if(status) query = query.eq('status', status);
     if(genre) query = query.ilike('genre', `%${genre}%`);

     //Searching by title or author 

     if(search) {
        query = query.or(`title.ilike.%${search}%, author.ilike.%${search}%`)
     }

     //Sorting

     if(sort){
        query = query.order(sort, {ascending: order !== 'desc'});
     }
     else{
        query = query .order('created_at', {ascending: false});
     }

     const {data, error} = await query;
     if(error) res.status(500).json({error: error.message});
    
     res.json(data);
}

//Get one book by id 

const getBookById = async(req,res) =>{
    const {id} = req.params;
    const {data, error} = await supabase.from('book').select('*').eq('id',id).single();
    if(error) return res.status(404).json({error:error.message});
    res.json(data)
}

//POST create a new book

// why select() and single()

const createBook = async(req,res)=>{
    const {title,author, genre, status, rating , notes} = req.body;
    const {data, error} = await supabase.from('books').insert([{title,author, genre, status, rating, notes}]).select().single();
    if(error) return res.status(400).json({error : error.message });
    res.status(201).json(data);
}

// PUT Update Book 

const updateBook = async(req,res)=>{
    const {id} = req.params;
    const {title, author , genre , status, rating , notes } = req.body;

    const {data , error } = await supabase.from('books').update({
        title, author , genre , status, rating , notes , updated_at : new Date(),
    }).eq('id', id).select().single();
    
    if(error) res.status(400).json({error: error.message})
    res.json(data)
}


// Delete from book 

const deleteBook = async(req,res) =>{
    const{id} = req.params;
    const {data, error} = await supabase.from('books').delete().eq('id', id);
    if(error) res.status(400).json({error: error.message});
    res.json({message : "Book deleted successfully"})
}

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
}
