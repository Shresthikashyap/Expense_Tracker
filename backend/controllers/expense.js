import Expense from '../models/Expense.js';
import mongoose from 'mongoose';

const CreateExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;
    
    const expense = new Expense({
      amount,
      category,
      date: date || Date.now(),
      description,
      userId: req.userId
    });

    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create expense' });
  }
}


const GetAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId })
      .sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
}


const GetExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ 
      _id: req.params.id, 
      userId: req.userId 
    });
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    res.json(expense);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expense' });
  }
}


const UpdateExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;
    
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { amount, category, date, description },
      { new: true, runValidators: true }
    );
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    res.json(expense);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update expense' });
  }
}


const DeleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.userId 
    });
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete expense' });
  }
}


const GetMonthlySummary =  async (req, res) => {
  try {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const summary = await Expense.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.userId), // fixed field name
          date: { $gte: firstDayOfMonth, $lte: lastDayOfMonth }
        }
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
          count: { $sum: 1 },
          averageAmount: { $avg: "$amount" }
        }
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          total: { $round: ["$total", 2] },
          count: 1,
          averageAmount: { $round: ["$averageAmount", 2] }
        }
      },
      { $sort: { total: -1 } }
    ]);

console.log('Monthly Summary:', summary);
   
    const grandTotal = summary.reduce((acc, item) => acc + item.total, 0);

    res.json({
      month: now.toLocaleString('default', { month: 'long', year: 'numeric' }),
      summary,
      grandTotal: Math.round(grandTotal * 100) / 100,
      totalTransactions: summary.reduce((acc, item) => acc + item.count, 0)
    });
  } catch (error) {
    console.error('Summary Error:', error);
    res.status(500).json({ error: 'Failed to generate summary' });
  }
}

export default {
  CreateExpense,
  GetAllExpenses,
    GetExpense,
    UpdateExpense,
    DeleteExpense,
    GetMonthlySummary
};