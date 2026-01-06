const mongoose = require('mongoose');

const TraceabilitySchema = new mongoose.Schema({
  // 溯源码
  traceCode: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  // 关联的商品ID
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  // 种植信息
  plantingInfo: {
    farm: {
      type: String,
      required: true,
      trim: true
    },
    field: {
      type: String,
      required: true,
      trim: true
    },
    plantingDate: {
      type: Date,
      required: true
    },
    harvestDate: {
      type: Date,
      required: true
    },
    harvestWorker: {
      type: String,
      required: true,
      trim: true
    }
  },
  // 质检信息
  qualityInfo: {
    inspector: {
      type: String,
      required: true,
      trim: true
    },
    inspectionDate: {
      type: Date,
      required: true
    },
    reportUrl: {
      type: String,
      trim: true
    },
    result: {
      type: String,
      required: true,
      enum: ['合格', '不合格'],
      default: '合格'
    }
  },
  // 物流轨迹
  logisticsTrace: [{
    time: {
      type: Date,
      required: true
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      required: true,
      trim: true
    }
  }],
  // 产地可视化
  visualization: {
    videoUrl: {
      type: String,
      trim: true
    },
    panoramaUrl: {
      type: String,
      trim: true
    }
  },
  // 状态
  isActive: {
    type: Boolean,
    default: true
  },
  // 创建和更新时间
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Traceability', TraceabilitySchema);
