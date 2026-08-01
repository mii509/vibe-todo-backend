const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '할일 내용은 필수입니다.'],
      trim: true,
      maxlength: [500, '할일은 500자 이하로 입력해 주세요.'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: 'todos',
  }
);

module.exports = mongoose.model('Todo', todoSchema);
