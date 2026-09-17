const Joi = require('joi');

/**
 * ==========================================================
 * CENTRALIZED JOI VALIDATION SCHEMAS: Data Integrity Layer
 * ==========================================================
 */

// 1. Listing Schema Validator
module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().trim().min(3).max(150).required().messages({
            'string.empty': 'Listing title is required',
            'string.min': 'Title must be at least 3 characters long',
            'string.max': 'Title cannot exceed 150 characters'
        }),
        description: Joi.string().trim().min(5).required().messages({
            'string.empty': 'Listing description is required',
            'string.min': 'Description must be at least 5 characters long'
        }),
        location: Joi.string().trim().required().messages({
            'string.empty': 'Location city is required'
        }),
        country: Joi.string().trim().required().messages({
            'string.empty': 'Country name is required'
        }),
        price: Joi.number().min(0).required().messages({
            'number.base': 'Price must be a valid number',
            'number.min': 'Price cannot be negative'
        }),
        image: Joi.alternatives().try(
            Joi.string().allow("", null),
            Joi.object({
                url: Joi.string().allow("", null),
                filename: Joi.string().allow("", null)
            })
        ).optional(),
        category: Joi.string().valid(
            "trending",
            "rooms",
            "iconic cities",
            "mountains",
            "castles",
            "amazing pools",
            "camping",
            "farms",
            "arctic",
            "beachfront",
            "luxury"
        ).allow("", null).optional(),
        geometry: Joi.object({
            type: Joi.string().valid('Point'),
            coordinates: Joi.array().items(Joi.number()).length(2)
        }).optional()
    }).required()
});

// 2. Review Schema Validator
module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().integer().min(1).max(5).required().messages({
            'number.min': 'Rating must be at least 1 star',
            'number.max': 'Rating cannot exceed 5 stars'
        }),
        comment: Joi.string().trim().min(2).max(1000).required().messages({
            'string.empty': 'Review comment cannot be blank',
            'string.min': 'Review comment must be at least 2 characters long'
        })
    }).required()
});

// 3. Booking Schema Validator (Scalable Booking Backend)
module.exports.bookingSchema = Joi.object({
    booking: Joi.object({
        checkIn: Joi.date().iso().required().messages({
            'date.base': 'Check-in date must be a valid date',
            'any.required': 'Check-in date is required'
        }),
        checkOut: Joi.date().iso().greater(Joi.ref('checkIn')).required().messages({
            'date.base': 'Check-out date must be a valid date',
            'date.greater': 'Check-out date must be after check-in date',
            'any.required': 'Check-out date is required'
        }),
        nights: Joi.number().integer().min(1).optional(),
        guests: Joi.number().integer().min(1).max(20).default(1).required().messages({
            'number.min': 'At least 1 guest is required',
            'number.max': 'Maximum guest capacity exceeded (max 20)'
        }),
        totalPrice: Joi.number().min(0).optional(),
        currency: Joi.string().trim().max(5).default("INR").optional(),
        guestName: Joi.string().trim().max(100).allow("", null).optional(),
        guestEmail: Joi.string().email().allow("", null).optional(),
        guestPhone: Joi.string().trim().max(25).allow("", null).optional()
    }).required()
});

// 4. Geospatial Location Query Validator (sub-10ms 2dsphere indexing)
module.exports.geoQuerySchema = Joi.object({
    lat: Joi.number().min(-90).max(90).required().messages({
        'number.base': 'Latitude must be a valid coordinate number',
        'number.min': 'Latitude must be between -90 and 90',
        'number.max': 'Latitude must be between -90 and 90'
    }),
    lng: Joi.number().min(-180).max(180).required().messages({
        'number.base': 'Longitude must be a valid coordinate number',
        'number.min': 'Longitude must be between -180 and 180',
        'number.max': 'Longitude must be between -180 and 180'
    }),
    distance: Joi.number().min(100).max(20000000).default(50000).optional(), // in meters, default 50km
    radius: Joi.number().min(100).max(20000000).optional(),
    category: Joi.string().allow("", null).optional(),
    search: Joi.string().allow("", null).optional()
});