import { Request, Response } from 'express';
import { bookModel } from '../models/bookModel';
import { openaiService } from '../services/openaiService';
import path from 'path';
import fs from 'fs';

export const bookController = {
  async uploadBook(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No image file uploaded' });
      }

      const imagePath = req.file.path;
      const imageUrl = `/uploads/${req.file.filename}`;

      const bookInfo = await openaiService.extractBookInfo(imagePath);

      if (bookInfo.confidence < 0.3) {
        fs.unlinkSync(imagePath);
        return res.status(400).json({
          error: 'Could not identify a book in the image',
          confidence: bookInfo.confidence
        });
      }

      const book = bookModel.create({
        title: bookInfo.title,
        author: bookInfo.author,
        imageUrl,
        imagePath
      });

      res.status(201).json({
        book,
        extraction: bookInfo
      });
    } catch (error) {
      console.error('Error uploading book:', error);
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({ error: 'Failed to process book upload' });
    }
  },

  async getAllBooks(req: Request, res: Response) {
    try {
      const books = bookModel.findAll();
      res.json({ books });
    } catch (error) {
      console.error('Error fetching books:', error);
      res.status(500).json({ error: 'Failed to fetch books' });
    }
  },

  async deleteBook(req: Request, res: Response) {
    try {
      const bookId = parseInt(req.params.id);
      const book = bookModel.findById(bookId);

      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }

      if (fs.existsSync(book.imagePath)) {
        fs.unlinkSync(book.imagePath);
      }

      bookModel.delete(bookId);
      res.json({ message: 'Book deleted successfully' });
    } catch (error) {
      console.error('Error deleting book:', error);
      res.status(500).json({ error: 'Failed to delete book' });
    }
  }
};
