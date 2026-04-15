import logo from './logo.svg'
import searchIcon from './searchIcon.svg'
import closeIcon from './closeIcon.svg'
import hero_img from './heroImage.png'
import menuIcon from './menuIcon.svg';
import calender_icon from './calenderIcon.svg'
import img1 from './img1.jpg'
import img2 from './img2.jpg'
import img3 from './img3.webp'
import img4 from './img4.jpg';
import home_icon from './homeIcon.svg';
import bedge_icon from './badgeIcon.svg';
import location_icon from './locationFilledIcon.svg'
import heart_icon from './heartIcon.svg'
import { LuWifi } from "react-icons/lu";
import exclusiveOffer from './exclusiveofferCardImg1.png';
import exclusiveOffer2 from './exclusiveofferCardImg2.png';
import exclusiveOffer3 from './exclusiveofferCardImg3.png';
import locations_icon from './locationIcon.svg';
import arrow from './arrowIcon.svg';
import starIcon_filled from './starIconFilled.svg';
import starIcon_outlined from './starIconOutlined.svg';
import instagram_icon from './instagramIcon.svg';
import facebook_icon from './facebookIcon.svg';
import linkendin_icon from './linkendinIcon.svg';
import twitter_icon from './twitterIcon.svg';
import freeBreakfast_icon from './freeBreakfasticon.svg';
import roomService_icon from './roomServiceicon.svg';
import mountain_icon from './mountainIcon.svg';
import pool_icon from './poolIcon.svg';
import freeWifi from './freeWifiIcon.svg';
import guest_icon from './guestsIcon.svg';
import dashboard_icon from './dashboardIcon.svg';
import add_icon from './addIcon.svg'
import list_icon from './listIcon.svg';
import totalBooking_icon from './totalBookingIcon.svg';
import totalRevenue_icon from './totalRevenueIcon.svg';
import upload_area from './uploadArea.svg'



export const items = {
    logo,
    searchIcon,
    closeIcon,
    hero_img,
    menuIcon,
    calender_icon,
    starIcon_filled,
    location_icon,
    locations_icon,
    arrow,
    starIcon_filled,
    starIcon_outlined,
    instagram_icon,
    facebook_icon,
    linkendin_icon,
    twitter_icon,
    freeBreakfast_icon,
    roomService_icon,
    mountain_icon,
    pool_icon,
    freeWifi,
    guest_icon,
    dashboard_icon,
    add_icon,
    list_icon,
    totalBooking_icon,
    totalRevenue_icon,
    upload_area
    

}
export const cities = [
    'Dubai',
    'Singapore',
    'New York',
    'London'
]
// Exclusive Offers Dummy Data
export const exclusiveOffers = [
    {
        _id: 1,
        title: 'Summer Space Package',
        description: 'Enjoy a complimentry night and daily Breakfast',
        expiryDate: 'August 31',
        image: exclusiveOffer,
        priceOff: 25
    },
    {
        _id: 2,
        title: 'Romantic Gateway',
        description: 'Special couples package including Spa tratment',
        expiryDate: 'september 25',
        image: exclusiveOffer2,
        priceOff: 20
    },
    {
        _id: 3,
        title: 'Luxury Retreate',
        description: 'book 50 days in advance and save on your stay at any of our luxury properties worldwide',
        expiryDate: 'september 20',
        image: exclusiveOffer3,
        priceOff: 35
    }
]

// Testimonials Dummy Data
export const testimonials = [
    {
        id: 1,
        name: 'Emma Rodriguez',
        address: 'Barcelona spain',
        image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
        rating: 5,
        review: "I've used many platforms but none compare to the personalized experience and attention to the detail the Quickstay provides."
    },
    {
        id: 2,
        name: 'Lian Johansan',
        address: 'New York USA',
        image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
        rating: 4,
        review: "Quickstay exceeded my expectations. the booking process was seemless, and the hotel were absolutly top-notch highly recommended!"
    },
    {
        id: 3,
        name: 'Shophia Lee',
        address: 'Souel, South korea',
        image: 'https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200',
        rating: 5,
        review: "Amezing service! i always find the best luxury accomadations through Quickstay, their recommendations never disappoint!"
    },

]

//Facility Icon
export const facilityIcons = {
    'Free Wifi': items.freeWifi,
    'Free Breakfast': items.freeBreakfast_icon,
    'Room Service': items.roomService_icon,
    'Mountain View': items.mountain_icon,
    'Pool Access': items.pool_icon
}

// User Dummy Data

export const userDummyData = {
    '_id': 'user_2unqyL4diJFP1E3pIBnasc7w8hP',
    'userName': 'drea.mworld53',
    'email': 'sk2460297@gmail.com',
    'hotel': 'https://tse2.mm.bing.net/th/id/OIP.K9q-gO3H3db3FXPVdJ55UQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3S',
    'role': 'hotelOwner',
    'createdAt': '2025-04-10T06:26:04.013Z',
    'updatedAt': '2025-04-10T06:26:04.013Z',
    '_v': 1,
    "recentSearchedCities": [
        "New York"
    ]
}


// For Room Detail Page
export const roomCommonData = [
    { icon: home_icon, title: 'Clean & safe stay', description: 'a well-maintained and hygienic space just for you' },
    { icon: bedge_icon, title: 'Enhanced Cleaning', description: "This host follow satyabnab's strict cleaning standards" },
    { icon: location_icon, title: 'Excellent Location', description: "90% of guests rated the location 5 stars" },
    { icon: heart_icon, title: 'Smooth Check-In ', description: "100% of guests check-in a 5-stars rating" }
]


// Hotel Dummy Data
export const hotelDummyData = {
    '_id': '67f76393197ac559e4089b72',
    'name': 'Harborview Suites',
    'address': 'Main Road  125 Street , 23 Colony',
    'contact': '+01234567890',
    'owner': userDummyData,
    'city': 'New York',
    'createdAt': '2025-04-10T06:26:04.013Z',
    'updatedAt': '2025-04-10T06:26:04.013Z',
    '_v': 0

}


// Room Dummy Data
export const roomDummyData = [
    {
        '_id': '67f7647c197ac559e4089b96',
        'hotel': hotelDummyData,
        'pricePerNight': 355,
        'roomType': 'Double bed',
        'amenities': ['Room Service', 'Mountain View', 'Pool Access'],
        'images': [img1, img2, img3, img4],
        'isAvailable': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0
    },
    {
        '_id': '67f76452197ac559e4089b8e',
        'hotel': hotelDummyData,
        'pricePerNight': 355,
        'roomType': 'Double bed',
        'amenities': ['Room Service', 'Mountain View', 'Pool Access'],
        'images': [img2, img3, img4, img1],
        'isAvailable': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0
    },
    {
        '_id': '67f76406197ac559e4089b82',
        'hotel': hotelDummyData,
        'pricePerNight': 355,
        'roomType': 'Double bed',
        'amenities': ['Room Service', 'Mountain View', 'Pool Access'],
        'images': [img3, img4, img1, img2],
        'isAvailable': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0
    },
    {
        '_id': '67f763d8197ac559e4089b7a',
        'hotel': hotelDummyData,
        'pricePerNight': 355,
        'roomType': 'Single bed',
        'amenities': ['Room Service', 'Mountain View', 'Pool Access'],
        'images': [img4, img1, img2, img3],
        'isAvailable': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0
    }
]

// User Bookings Dummy Data
export const userBookingsDummyData = [
    {
        '_id': '67f76839994a731e97d3b8ce',
        'user': userDummyData,
        'room': roomDummyData[1],
        'hotel': hotelDummyData,
        "checkInDate": "2025-04-30T00:00:00.000Z",
        "checkOutDate": "2025-05-01T00:00:00.000Z",
        'totalPrice': 287,
        'guests': 1,
        'status': 'pending',
        'paymentMethod': 'stripe',
        'isPaid': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0

    },
    {
        '_id': '67f76839994a731e97d3b8ce',
        'user': userDummyData,
        'room': roomDummyData[0],
        'hotel': hotelDummyData,
        "checkInDate": "2025-04-30T00:00:00.000Z",
        "checkOutDate": "2025-05-01T00:00:00.000Z",
        'totalPrice': 287,
        'guests': 1,
        'status': 'pending',
        'paymentMethod': 'stripe',
        'isPaid': false,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0

    },
    {
        '_id': '67f76839994a731e97d3b8ce',
        'user': userDummyData,
        'room': roomDummyData[3],
        'hotel': hotelDummyData,
        "checkInDate": "2025-04-30T00:00:00.000Z",
        "checkOutDate": "2025-05-01T00:00:00.000Z",
        'totalPrice': 287,
        'guests': 1,
        'status': 'pending',
        'paymentMethod': 'stripe',
        'isPaid': true,
        'createdAt': '2025-04-10T06:26:04.013Z',
        'updatedAt': '2025-04-10T06:26:04.013Z',
        '_v': 0

    },
]

// Dashboard Dummy Data

export const dashboardDummyData = {
    'totalBookings': 3,
    'totalRevnue': 897,
    'bookings': userBookingsDummyData

}

// --------- SVG code for Book Icon------
/* 
const BookIcon = ()=>(
    <svg className="w-4 h-4 text-gray-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4" />
</svg>
)

*/