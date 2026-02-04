import React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./HomePage.css";
import { VscHeartFilled } from "react-icons/vsc";
import { LuPawPrint } from "react-icons/lu";
import { FaPaw } from "react-icons/fa";
import { LuCat } from "react-icons/lu";
import { FaSyringe, FaHeartbeat, FaCut, FaSpa } from "react-icons/fa";
import { FaPersonWalkingArrowRight } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaPhoneAlt,
} from "react-icons/fa";
import { TfiHeadphoneAlt } from "react-icons/tfi";





const testimonials = [
    { name: "🇩🇪🇻🇴🇳 🇱🇦🇳🇪", title: "𝖮𝗉𝖾𝗋𝖺𝗍𝗂𝗈𝗇𝗌 𝖣𝗂𝗋𝖾𝖼𝗍𝗈𝗋", img: "https://i.pinimg.com/736x/7e/46/c6/7e46c6d2798eff446b365c5246f4c9ca.jpg", rating: 5, desc: "𝘞𝘦 𝘸𝘦𝘳𝘦 𝘴𝘰 𝘵𝘰𝘶𝘤𝘩𝘦𝘥 𝘣𝘺 𝘵𝘩𝘦 𝘤𝘢𝘳𝘦 𝘢𝘯𝘥 𝘤𝘰𝘮𝘱𝘢𝘴𝘴𝘪𝘰𝘯 [𝘗𝘈𝘞𝘡𝘠] 𝘴𝘩𝘰𝘸𝘦𝘥 𝘰𝘶𝘳 𝘱𝘦𝘵𝘴. 𝘞𝘦 𝘳𝘦𝘤𝘦𝘪𝘷𝘦𝘥 𝘥𝘢𝘪𝘭𝘺 𝘶𝘱𝘥𝘢𝘵𝘦𝘴 𝘢𝘯𝘥 𝘱𝘩𝘰𝘵𝘰𝘴, 𝘸𝘩𝘪𝘤𝘩 𝘨𝘢𝘷𝘦 𝘶𝘴 𝘱𝘦𝘢𝘤𝘦 𝘰𝘧 𝘮𝘪𝘯𝘥 𝘸𝘩𝘪𝘭𝘦 𝘵𝘳𝘢𝘷𝘦𝘭𝘪𝘯𝘨. 𝘖𝘶𝘳 𝘥𝘰𝘨𝘴 𝘤𝘢𝘮𝘦 𝘩𝘰𝘮𝘦 𝘩𝘢𝘱𝘱𝘺 𝘢𝘯𝘥 𝘤𝘢𝘭𝘮!" },
    { name: "🇪🇸🇹🇭🇪🇷 🇭🇴🇼🇦🇷🇩", title: "𝖮𝗉𝖾𝗋𝖺𝗍𝗂𝗈𝗇𝗌 𝖣𝗂𝗋𝖾𝖼𝗍𝗈𝗋", img: "https://i.pinimg.com/736x/d1/81/e4/d181e44cf0a7d5f9190bc96939da4164.jpg", rating: 5, desc: "[𝘗𝘈𝘞𝘡𝘠] 𝘪𝘴 𝘪𝘯𝘤𝘳𝘦𝘥𝘪𝘣𝘭𝘺 𝘵𝘳𝘶𝘴𝘵𝘸𝘰𝘳𝘵𝘩𝘺 𝘢𝘯𝘥 𝘱𝘢𝘴𝘴𝘪𝘰𝘯𝘢𝘵𝘦 𝘢𝘣𝘰𝘶𝘵 𝘢𝘯𝘪𝘮𝘢𝘭𝘴. 𝘛𝘩𝘦𝘺 𝘢𝘭𝘸𝘢𝘺𝘴 𝘢𝘳𝘳𝘪𝘷𝘦 𝘰𝘯 𝘵𝘪𝘮𝘦 𝘢𝘯𝘥 𝘮𝘢𝘬𝘦 𝘴𝘶𝘳𝘦 𝘰𝘶𝘳 𝘥𝘰𝘨 𝘪𝘴 𝘸𝘢𝘭𝘬𝘦𝘥, 𝘴𝘢𝘧𝘦, 𝘢𝘯𝘥 𝘴𝘦𝘤𝘶𝘳𝘦." },
    { name: "🇯🇪🇳🇳🇾 🇼🇮🇱🇸🇴🇳", title: "𝖮𝗉𝖾𝗋𝖺𝗍𝗂𝗈𝗇𝗌 𝖣𝗂𝗋𝖾𝖼𝗍𝗈𝗋", img: "https://i.pinimg.com/1200x/1c/85/2e/1c852ea928150dfcf54c5457dbca0a35.jpg", rating: 5, desc: "𝘐 𝘸𝘢𝘴 𝘸𝘰𝘳𝘳𝘪𝘦𝘥 𝘢𝘣𝘰𝘶𝘵 𝘭𝘦𝘢𝘷𝘪𝘯𝘨 𝘮𝘺 𝘵𝘪𝘮𝘪𝘥 𝘤𝘢𝘵, 𝘣𝘶𝘵 [𝘗𝘈𝘞𝘡𝘠] 𝘸𝘢𝘴 𝘱𝘢𝘵𝘪𝘦𝘯𝘵 𝘢𝘯𝘥 𝘮𝘢𝘥𝘦 𝘩𝘦𝘳 𝘧𝘦𝘦𝘭 𝘤𝘰𝘮𝘧𝘰𝘳𝘵𝘢𝘣𝘭𝘦 𝘳𝘪𝘨𝘩𝘵 𝘢𝘸𝘢𝘺." },

    { name: "🇸🇲🇮🇹🇭", title: "𝖯𝖾𝗍 𝖮𝗐𝗇𝖾𝗋", img: "https://i.pinimg.com/1200x/2b/b6/3e/2bb63eb96b47d44977cf2ba77145f127.jpg", rating: 5, desc: "𝘐 𝘩𝘪𝘨𝘩𝘭𝘺 𝘳𝘦𝘤𝘰𝘮𝘮𝘦𝘯𝘥 [𝘗𝘈𝘸𝘻𝘺] 𝘧𝘰𝘳 𝘱𝘦𝘵𝘴 𝘸𝘪𝘵𝘩 𝘴𝘱𝘦𝘤𝘪𝘢𝘭 𝘯𝘦𝘦𝘥𝘴. 𝘛𝘩𝘦𝘺 𝘸𝘦𝘳𝘦 𝘪𝘯𝘤𝘳𝘦𝘥𝘪𝘣𝘭𝘺 𝘱𝘢𝘵𝘪𝘦𝘯𝘵 𝘸𝘪𝘵𝘩 𝘮𝘺 𝘴𝘦𝘯𝘪𝘰𝘳 𝘥𝘰𝘨’𝘴 𝘮𝘦𝘥𝘪𝘤𝘢𝘵𝘪𝘰𝘯 𝘳𝘰𝘶𝘵𝘪𝘯𝘦 𝘢𝘯𝘥 𝘪𝘮𝘮𝘦𝘥𝘪𝘢𝘵𝘦𝘭𝘺 𝘯𝘰𝘵𝘪𝘤𝘦𝘥 𝘪𝘧 𝘢𝘯𝘺𝘵𝘩𝘪𝘯𝘨 𝘴𝘦𝘦𝘮𝘦𝘥 '𝘰𝘧𝘧' 𝘸𝘪𝘵𝘩 𝘵𝘩𝘦𝘪𝘳 𝘩𝘦𝘢𝘭𝘵𝘩." },
    { name: "🇰🇷🇮🇸🇹🇮🇳 🇼🇦🇹🇸🇴🇳", title: "𝖣𝗈𝗀 𝖯𝖺𝗋𝖾𝗇𝗍", img: "https://i.pinimg.com/736x/2b/a7/7c/2ba77c5cc296562a091346b8327c5a2f.jpg", rating: 4, desc: "𝘔𝘺 𝘥𝘰𝘨 𝘪𝘴 𝘶𝘴𝘶𝘢𝘭𝘭𝘺 𝘵𝘦𝘳𝘳𝘪𝘧𝘪𝘦𝘥 𝘰𝘧 𝘴𝘵𝘳𝘢𝘯𝘨𝘦𝘳𝘴, 𝘣𝘶𝘵 𝘵𝘩𝘦𝘺 𝘸𝘦𝘳𝘦 𝘴𝘰 𝘱𝘢𝘵𝘪𝘦𝘯𝘵 𝘢𝘯𝘥 𝘱𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭. [𝘌𝘕𝘡𝘖] 𝘤𝘢𝘮𝘦 𝘣𝘢𝘤𝘬 𝘭𝘰𝘰𝘬𝘪𝘯𝘨 𝘩𝘢𝘯𝘥𝘴𝘰𝘮𝘦 𝘢𝘯𝘥—𝘮𝘰𝘳𝘦 𝘪𝘮𝘱𝘰𝘳𝘵𝘢𝘯𝘵𝘭𝘺—𝘤𝘰𝘮𝘱𝘭𝘦𝘵𝘦𝘭𝘺 𝘳𝘦𝘭𝘢𝘹𝘦𝘥." },
    { name: "🇯🇦🇨🇴🇧 🇯🇴🇳🇪🇸", title: "𝖢𝖺𝗍 𝖮𝗐𝗇𝖾𝗋", img: "https://i.pinimg.com/1200x/e8/09/8a/e8098a3d487b4fd7b8d591d7d9db32bb.jpg", rating: 5, desc: "𝘚𝘪𝘯𝘤𝘦 𝘴𝘵𝘢𝘳𝘵𝘪𝘯𝘨 𝘵𝘳𝘢𝘪𝘯𝘪𝘯𝘨 𝘸𝘪𝘵𝘩 [𝘗𝘈𝘞𝘡𝘠], 𝘰𝘶𝘳 𝘥𝘰𝘨 𝘩𝘢𝘴 𝘨𝘰𝘯𝘦 𝘧𝘳𝘰𝘮 𝘳𝘦𝘢𝘤𝘵𝘪𝘷𝘦 𝘵𝘰 𝘤𝘢𝘭𝘮. 𝘛𝘩𝘦𝘪𝘳 𝘱𝘰𝘴𝘪𝘵𝘪𝘷𝘦 𝘦𝘯𝘦𝘳𝘨𝘺 𝘢𝘯𝘥 𝘩𝘶𝘮𝘰𝘳 𝘮𝘢𝘥𝘦 𝘵𝘩𝘦 𝘴𝘦𝘴𝘴𝘪𝘰𝘯𝘴 𝘴𝘰𝘮𝘦𝘵𝘩𝘪𝘯𝘨 𝘸𝘦 𝘣𝘰𝘵𝘩 𝘭𝘰𝘰𝘬𝘦𝘥 𝘧𝘰𝘳𝘸𝘢𝘳𝘥 𝘵𝘰." },

    { name: "🇸🇺🇸🇭🇲🇦 🇬🇷🇴🇻🇪🇷", title: "𝖯𝖾𝗍 𝖫𝗈𝗏𝖾𝗋", img: "https://i.pinimg.com/736x/5b/0a/3b/5b0a3b28176b91223d06a69b0a4b65a9.jpg", rating: 5, desc: "[𝘗𝘈𝘞𝘡𝘠] 𝘥𝘪𝘥𝘯'𝘵 𝘫𝘶𝘴𝘵 𝘭𝘰𝘰𝘬 𝘢𝘧𝘵𝘦𝘳 𝘮𝘺 𝘥𝘰𝘨𝘴; 𝘵𝘩𝘦𝘺 𝘭𝘰𝘰𝘬𝘦𝘥 𝘢𝘧𝘵𝘦𝘳 𝘮𝘺 𝘩𝘰𝘶𝘴𝘦 𝘵𝘰𝘰! 𝘐 𝘳𝘦𝘵𝘶𝘳𝘯𝘦𝘥 𝘵𝘰 𝘩𝘢𝘱𝘱𝘺, 𝘤𝘢𝘭𝘮 𝘱𝘦𝘵𝘴 𝘢𝘯𝘥 𝘢 𝘴𝘱𝘰𝘵𝘭𝘦𝘴𝘴 𝘩𝘰𝘮𝘦. 𝘛𝘩𝘦𝘺 𝘦𝘷𝘦𝘯 𝘣𝘳𝘰𝘶𝘨𝘩𝘵 𝘪𝘯 𝘮𝘺 𝘮𝘢𝘪𝘭 𝘢𝘯𝘥 𝘸𝘢𝘵𝘦𝘳𝘦𝘥 𝘵𝘩𝘦 𝘱𝘭𝘢𝘯𝘵𝘴." },
    { name: "🇵🇷🇮🇹🇮 🇸🇮🇳🇭🇦", title: "𝖣𝗈𝗀 𝖳𝗋𝖺𝗂𝗇𝖾𝗋", img: "https://i.pinimg.com/736x/7a/1e/4c/7a1e4c890c618df4132d895c1fc45f2a.jpg", rating: 5, desc: "[𝘗𝘈𝘞𝘡𝘠] 𝘸𝘦𝘯𝘵 𝘢𝘣𝘰𝘷𝘦 𝘢𝘯𝘥 𝘣𝘦𝘺𝘰𝘯𝘥 𝘸𝘪𝘵𝘩 𝘤𝘢𝘳𝘦. 𝘛𝘩𝘦 𝘥𝘢𝘪𝘭𝘺 𝘱𝘩𝘰𝘵𝘰 𝘢𝘯𝘥 𝘷𝘪𝘥𝘦𝘰 𝘶𝘱𝘥𝘢𝘵𝘦𝘴 𝘮𝘢𝘥𝘦 𝘮𝘺 𝘥𝘢𝘺 𝘢𝘯𝘥 𝘤𝘰𝘮𝘱𝘭𝘦𝘵𝘦𝘭𝘺 𝘳𝘦𝘢𝘴𝘴𝘶𝘳𝘦𝘥 𝘮𝘦 𝘵𝘩𝘢𝘵 [𝘔𝘐𝘓𝘖] 𝘸𝘢𝘴 𝘩𝘢𝘷𝘪𝘯𝘨 𝘢 𝘣𝘭𝘢𝘴𝘵." },
    { name: "🇦🇳🇺 🇸🇮🇳🇬🇭", title: "𝖯𝖾𝗍 𝖮𝗐𝗇𝖾𝗋", img: "https://i.pinimg.com/736x/cf/ce/3f/cfce3f950586389debd28aaf7ed1944c.jpg", rating: 4, desc: "𝘚𝘪𝘯𝘤𝘦 𝘴𝘵𝘢𝘳𝘵𝘪𝘯𝘨 𝘵𝘳𝘢𝘪𝘯𝘪𝘯𝘨 𝘸𝘪𝘵𝘩 [𝘗𝘈𝘞𝘡𝘠], 𝘰𝘶𝘳 𝘥𝘰𝘨 𝘩𝘢𝘴 𝘨𝘰𝘯𝘦 𝘧𝘳𝘰𝘮 𝘳𝘦𝘢𝘤𝘵𝘪𝘷𝘦 𝘵𝘰 𝘤𝘢𝘭𝘮. 𝘛𝘩𝘦𝘪𝘳 𝘱𝘰𝘴𝘪𝘵𝘪𝘷𝘦 𝘦𝘯𝘦𝘳𝘨𝘺 𝘢𝘯𝘥 𝘩𝘶𝘮𝘰𝘳 𝘮𝘢𝘥𝘦 𝘵𝘩𝘦 𝘴𝘦𝘴𝘴𝘪𝘰𝘯𝘴 𝘴𝘰𝘮𝘦𝘵𝘩𝘪𝘯𝘨 𝘸𝘦 𝘣𝘰𝘵𝘩 𝘭𝘰𝘰𝘬𝘦𝘥 𝘧𝘰𝘳𝘸𝘢𝘳𝘥 𝘵𝘰." },
];


const HomePage = () => {
    const navigate = useNavigate();
    const [slide, setSlide] = useState(0);

    const cardsPerSlide = 3;
    const startIndex = slide * cardsPerSlide;
    const currentCards = testimonials.slice(startIndex, startIndex + cardsPerSlide);

    const goToShop = (category) => {
        navigate(`/petshop?category=${category}`);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setSlide((prev) => (prev === 2 ? 0 : prev + 1));
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const services = [
        {
            title: "🇻🇦🇨🇨🇮🇳🇦🇹🇮🇴🇳",
            desc: "𝘗𝘳𝘰𝘵𝘦𝘤𝘵 𝘺𝘰𝘶𝘳 𝘱𝘦𝘵𝘴 𝘸𝘪𝘵𝘩 𝘵𝘪𝘮𝘦𝘭𝘺 𝘢𝘯𝘥 𝘴𝘢𝘧𝘦 𝘷𝘢𝘤𝘤𝘪𝘯𝘢𝘵𝘪𝘰𝘯𝘴.",
            img: "https://i.pinimg.com/736x/fc/03/7b/fc037b4351db98726de87c8b83400cea.jpg",
            icon: <FaSyringe />,
            path: "/vaccination",
        },
        {
            title: "🇭🇪🇦🇱🇹🇭 🇨🇭🇪🇨🇰",
            desc: "𝘙𝘦𝘨𝘶𝘭𝘢𝘳 𝘩𝘦𝘢𝘭𝘵𝘩 𝘤𝘩𝘦𝘤𝘬𝘶𝘱𝘴 𝘧𝘰𝘳 𝘢 𝘩𝘢𝘱𝘱𝘺 𝘱𝘦𝘵 𝘭𝘪𝘧𝘦.",
            img: "https://i.pinimg.com/1200x/0d/a6/42/0da642d65bdd91c71431c1d28cfcdbce.jpg",
            icon: <FaHeartbeat />,
            path: "/healthcheckup",
        },
        {
            title: "🇬🇷🇴🇴🇲🇮🇳🇬",
            desc: "𝘗𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭 𝘨𝘳𝘰𝘰𝘮𝘪𝘯𝘨 𝘧𝘰𝘳 𝘤𝘭𝘦𝘢𝘯 & 𝘴𝘵𝘺𝘭𝘪𝘴𝘩 𝘱𝘦𝘵𝘴.",
            img: "https://i.pinimg.com/1200x/88/fb/6e/88fb6ef364cee4c032c42a18bec11721.jpg",
            icon: <FaCut />,
            path: "/grooming",
        },
        {
            title: "🇼🇪🇱🇱🇳🇪🇸🇸 🇨🇦🇷🇪",
            desc: " 𝘗𝘳𝘦𝘷𝘦𝘯𝘵𝘪𝘷𝘦 𝘤𝘢𝘳𝘦 𝘵𝘰 𝘬𝘦𝘦𝘱 𝘱𝘦𝘵𝘴 𝘩𝘦𝘢𝘭𝘵𝘩𝘺 & 𝘢𝘤𝘵𝘪𝘷𝘦.",
            img: "https://i.pinimg.com/736x/5c/7f/3f/5c7f3f6d2aebf5a4ac160258a576a8d9.jpg",
            icon: <FaSpa />,
            path: "/petcare",
        },
    ];



    const products = [
        {
            img: "https://i.pinimg.com/736x/16/9d/8c/169d8c6b7c4e8f25c89bfa2c9b92f0f7.jpg",
            title: "Dog Hoodie",
            price: "$45",
            rating: 4,
        },
        {
            img: "https://i.pinimg.com/736x/0b/3c/8e/0b3c8e57ffcb1b2ff9c5e4a2a1f9d9b4.jpg",
            title: "Pet Food Pack",
            price: "$38",
            rating: 5,
        },
        {
            img: "https://i.pinimg.com/736x/ae/68/32/ae6832d2e88d3ed42f2bb2b5e1cfa1f6.jpg",
            title: "Chew Toy",
            price: "$25",
            rating: 4,
        },
        {
            img: "https://i.pinimg.com/736x/5b/3f/4d/5b3f4df3b29c07d6c3f73f01ffb56bde.jpg",
            title: "Pet Accessories",
            price: "$20",
            rating: 5,
        },
    ];






    return (
        <>
            <div className="home-container scroll-animate">
                <div className="home-left  ">
                    <h1>
                        𝐖𝐞 𝐚𝐫𝐞 𝐇𝐞𝐫𝐞 <br />
                        𝐭𝐨 𝐂𝐚𝐫𝐞 𝐨𝐟 <br />
                        𝐋𝐢𝐭𝐭𝐥𝐞 <img className="little-img" src="https://i.pinimg.com/1200x/95/b7/f5/95b7f5f1589efd853696571db7022a5f.jpg" alt="" /> 𝐏𝐞𝐭𝐬
                    </h1>

                    <p>
                        𝑾𝒆 𝒂𝒓𝒆 𝒉𝒆𝒓𝒆 𝒕𝒐 𝒑𝒓𝒐𝒗𝒊𝒅𝒆 𝒍𝒐𝒗𝒊𝒏𝒈 𝒄𝒂𝒓𝒆 𝒂𝒏𝒅 𝒂𝒕𝒕𝒆𝒏𝒕𝒊𝒐𝒏 𝒕𝒐 𝒚𝒐𝒖𝒓 𝒍𝒊𝒕𝒕𝒍𝒆 𝒑𝒆𝒕𝒔,                         𝒆𝒏𝒔𝒖𝒓𝒊𝒏𝒈 𝒕𝒉𝒆𝒊𝒓 𝒉𝒂𝒑𝒑𝒊𝒏𝒆𝒔𝒔 𝒂𝒏𝒅 𝒘𝒆𝒍𝒍-𝒃𝒆𝒊𝒏𝒈 𝒆𝒗𝒆𝒓𝒚 𝒔𝒕𝒆𝒑 𝒐𝒇 𝒕𝒉𝒆 𝒘𝒂𝒚.
                    </p>

                    <button className="get-started"   onClick={() => navigate("/about")}> 🇬🇪🇹 🇸🇹🇦🇷🇹🇪🇩  <FaPersonWalkingArrowRight className="start-icon" /> </button>
                </div>

                <div className="home-right ">

                    <div
                        className="service-card float-up"
                        onClick={() => navigate("/vaccination")}
                    >
                        <img className="icon" src="https://i.pinimg.com/736x/40/98/0e/40980ebc245a65123d4dbd51c4a81eee.jpg" alt="" />
                        <div>
                            <h4>𝖵𝖺𝖼𝖼𝗂𝗇𝖺𝗍𝗂𝗈𝗇</h4>
                            <span>𝘊𝘢𝘵 & 𝘋𝘰𝘨</span>
                        </div>
                    </div>

                    <div
                        className="service-card float-down"
                        onClick={() => navigate("/healthcheckup")}
                    >
                        <img className="iconn" src="https://i.pinimg.com/736x/cf/9d/5e/cf9d5e738db1ac0c1f49101830ccbfa5.jpg" alt="" />
                        <div>
                            <h4>𝖧𝖾𝖺𝗅𝗍𝗁 𝖢𝗁𝖾𝖼𝗄</h4>
                            <span>𝘗𝘦𝘵 𝘏𝘦𝘢𝘭𝘵𝘩</span>
                        </div>
                    </div>

                    <div
                        className="service-card float-up"
                        onClick={() => navigate("/grooming")}
                    >
                        <img className="iconn" src="https://i.pinimg.com/1200x/0e/25/60/0e2560d3c352b1013124194e722f5476.jpg" alt="" />
                        <div>
                            <h4>𝖦𝗋𝗈𝗈𝗆𝗂𝗇𝗀</h4>
                            <span>𝘊𝘭𝘦𝘢𝘯 & 𝘊𝘢𝘳𝘦</span>
                        </div>
                    </div>

                    <div
                        className="service-card float-down"
                        onClick={() => navigate("/petcare")}
                    >
                        <img className="iconn" src="https://i.pinimg.com/1200x/09/a3/ab/09a3ab6eae71bdf0afbaf17ddd9c9176.jpg" alt="" />
                        <div>
                            <h4>𝖶𝖾𝗅𝗅𝗇𝖾𝗌𝗌 𝖢𝖺𝗋𝖾</h4>
                            <span>𝘋𝘢𝘪𝘭𝘺  𝘊𝘢𝘳𝘦</span>
                        </div>
                    </div>
                </div>
            </div>


            <div className="wave-wrapper">
                <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
                    <path
                        d="M0,140
     C240,60 480,20 720,60
     C960,100 1200,180 1440,160
     L1440,0 L0,0 Z"
                        fill="#AE92FB"
                    />

                    <path
                        d="M0,130
     C240,50 480,10 720,50
     C960,90 1200,160 1440,140"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeDasharray="10 14"
                        opacity="0.9"
                    />

                </svg>
            </div>


            {/* ---2nd par--- */}

            <section className="halfmoon-section">
                {/* LEFT SIDE IMAGES */}
                {/* LEFT IMAGE AREA */}
                <div className="halfmoon-wrapper  scroll-left">
                    <div className="halfmoon img-one">
                        <img id="le" src="https://i.pinimg.com/736x/09/83/65/0983657dc310532611985051c37c58a0.jpg" alt="pet" />
                    </div>
                    <div className="halfmoon img-two">
                        <img src="https://i.pinimg.com/736x/3a/ad/f7/3aadf7efbf96683c44f0c56d1a729547.jpg" alt="pet" />
                    </div>
                    <div className="halfmoon img-three">
                        <img src="https://i.pinimg.com/474x/33/ae/f1/33aef1fbd1335f8e17454c3b5589f155.jpg" alt="pet" />
                    </div>
                </div>


                {/* RIGHT SIDE CONTENT */}
                <div className="about-content  scroll-right">
                    <span className="about-tag">
                        <LuPawPrint className="about-icon" />
                        𝐀𝐛𝐨𝐮𝐭 𝐔𝐬
                    </span>


                    <h2 className="we">
                        🇼🇪 🇬🇮🇻🇪 🇹🇭🇪 🇧🇪🇸🇹 🇨🇦🇷🇪 <br />
                        🇹🇭🇪🇾 🇩🇪🇸🇪🇷🇻🇪🇩.
                    </h2>

                    <p>
                        𝑷𝒓𝒐𝒑𝒆𝒓 𝒑𝒆𝒕 𝒄𝒂𝒓𝒆 𝒆𝒏𝒔𝒖𝒓𝒆𝒔 𝒚𝒐𝒖𝒓 𝒇𝒖𝒓𝒓𝒚 𝒄𝒐𝒎𝒑𝒂𝒏𝒊𝒐𝒏𝒔 𝒍𝒊𝒗𝒆 𝒉𝒂𝒑𝒑𝒚, 𝒉𝒆𝒂𝒍𝒕𝒉𝒚                         𝒍𝒊𝒗𝒆𝒔. 𝑹𝒆𝒈𝒖𝒍𝒂𝒓 𝒗𝒆𝒕𝒆𝒓𝒊𝒏𝒂𝒓𝒚 𝒗𝒊𝒔𝒊𝒕𝒔, 𝒂 𝒃𝒂𝒍𝒂𝒏𝒄𝒆𝒅 𝒅𝒊𝒆𝒕, 𝒆𝒙𝒆𝒓𝒄𝒊𝒔𝒆, 𝒂𝒏𝒅 𝒍𝒐𝒕𝒔                         𝒐𝒇 𝒍𝒐𝒗𝒆 𝒂𝒓𝒆 𝒌𝒆𝒚 𝒕𝒐 𝒕𝒉𝒆𝒊𝒓 𝒐𝒗𝒆𝒓𝒂𝒍𝒍 𝒘𝒆𝒍𝒍-𝒃𝒆𝒊𝒏𝒈.
                    </p>

                    <div className="about-features">
                        <div> <FaPaw className="hiii" /> 20+ 𝚝𝚊𝚕𝚎𝚗𝚝𝚎𝚍 𝚟𝚎𝚝𝚜</div>
                        <div> <FaPaw className="hiii" />  𝙲𝚎𝚛𝚝𝚒𝚏𝚒𝚌𝚊𝚝𝚎 𝚊𝚠𝚊𝚛𝚍𝚎𝚍</div>
                        <div> <FaPaw className="hiii" /> 10 𝚢𝚎𝚊𝚛𝚜 𝚘𝚏 𝚎𝚡𝚙𝚎𝚛𝚒𝚎𝚗𝚌𝚎</div>
                        <div> <FaPaw className="hiii" />  𝙼𝚊𝚍𝚎 𝚋𝚢 𝚙𝚛𝚘𝚏𝚎𝚜𝚜𝚒𝚘𝚗𝚊𝚕𝚜</div>
                        <div> <FaPaw className="hiii" />  𝚃𝚛𝚞𝚜𝚝𝚎𝚍 𝚋𝚢 𝚝𝚑𝚘𝚞𝚜𝚊𝚗𝚍𝚜</div>
                        <div> <FaPaw className="hiii" />  24/7 𝚙𝚎𝚝 𝚌𝚊𝚛𝚎</div>
                    </div>

                    <div className="about-divider">
                        <div className="divider-line"></div>
                        <span className="heart">
                            <VscHeartFilled className="hi" />
                        </span>
                    </div>


                    <button className="about-btn" onClick={() => navigate("/about")}>
                        ᴋɴᴏᴡ ᴀʙᴏᴜᴛ ᴜꜱ
                        <LuCat className="btn-icon" />
                    </button>

                </div>
            </section>


            {/* ----3rd par--- */}

            <section className="services-section">
                <div className="services-wrapper ">
                    {/* LEFT */}
                    <div className="services-left scroll-left">
                        <span className="services-tag">
                            <LuPawPrint className="tag-icon" /> 𝐎𝐮𝐫 𝐒𝐞𝐫𝐯𝐢𝐜𝐞𝐬
                        </span>

                        <h2 className="service-heading">
                            𝐇𝐞𝐫𝐞 𝐚𝐫𝐞 𝐎𝐮𝐫 <br />
                            𝐒𝐩𝐞𝐜𝐢𝐚𝐥 𝐏𝐞𝐭 𝐂𝐚𝐫𝐞 <br />
                            𝐒𝐞𝐫𝐯𝐢𝐜𝐞𝐬.
                        </h2>

                        <p className="service-subtext">
                            𝘗𝘳𝘰𝘱𝘦𝘳 𝘱𝘦𝘵 𝘤𝘢𝘳𝘦 𝘦𝘯𝘴𝘶𝘳𝘦𝘴 𝘺𝘰𝘶𝘳 𝘧𝘶𝘳𝘳𝘺 𝘤𝘰𝘮𝘱𝘢𝘯𝘪𝘰𝘯𝘴 𝘭𝘪𝘷𝘦 𝘩𝘢𝘱𝘱𝘺,                             𝘩𝘦𝘢𝘭𝘵𝘩𝘺 𝘭𝘪𝘷𝘦𝘴.
                        </p>
                        <button className="services-btn">
                            ᴠɪᴇᴡ ᴀʟʟ ᴍᴏʀᴇ
                            <FaPersonWalkingArrowRight className="btn-icon" />
                        </button>

                        <div className="services-image">
                            <img
                                src="https://i.pinimg.com/1200x/ad/0a/8e/ad0a8e0bb2ca660c49c529f8426ee950.jpg"
                                alt="pet play" className="oval-image"
                            />
                        </div>


                    </div>

                    {/* RIGHT */}
                    <div className="services-right scroll-right">
                        {services.map((item, index) => (
                            <div className="service-card-box" key={index}>
                                <img src={item.img} alt={item.title} />

                                <div className="service-icon">{item.icon}</div>

                                <h3 onClick={() => navigate(item.path)}>
                                    {item.title}
                                </h3>

                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ----- 4th par ----- */}



            <section className="pawzy-products scroll-animate">
                <span className="section-tag">𝐖𝐇𝐀𝐓 𝐖𝐄 𝐒𝐄𝐋𝐋</span>
                <h2 className="section-title">𝙿𝚊𝚠𝚣𝚢 𝙿𝚛𝚘𝚍𝚞𝚌𝚝𝚜</h2>

                <div className="product-menu">
                    <span onClick={() => goToShop("clothing")}>ᴄʟᴏᴛʜɪɴɢ</span>
                    <span>/</span>
                    <span onClick={() => goToShop("toys")}>ᴛᴏʏꜱ</span>
                    <span>/</span>
                    <span onClick={() => goToShop("food")}>ꜰᴏᴏᴅ</span>
                    <span>/</span>
                    <span onClick={() => goToShop("accessories")}>ᴀᴄᴄᴇꜱꜱᴏʀɪᴇꜱ</span>
                </div>

                <div className="product-images">
                    <div className="product-item">
                        <img src="https://i.pinimg.com/1200x/02/53/2d/02532da668e8c102491a19cb573790a1.jpg" />
                        <p className="title">𝘊𝘭𝘰𝘵𝘩𝘪𝘯𝘨</p>
                        <p className="rating">★★★★☆</p>
                        <p className="price">₹499</p>
                    </div>

                    <div className="product-item">
                        <img src="https://i.pinimg.com/1200x/87/2a/21/872a21fa9104331e7866b0a8ab3b7c07.jpg" />
                        <p className="title">𝘛𝘰𝘺𝘴</p>
                        <p className="rating">★★★★★</p>
                        <p className="price">₹300</p>
                    </div>

                    <div className="product-item">
                        <img src="https://i.pinimg.com/736x/30/9a/01/309a01235be92aa821b5f11527764b17.jpg" />
                        <p className="title">𝘍𝘰𝘰𝘥</p>
                        <p className="rating">★★★★☆</p>
                        <p className="price">₹199</p>
                    </div>

                    <div className="product-item">
                        <img src="https://i.pinimg.com/1200x/55/32/29/5532299d8e6b8ea8207d28f9c728e37c.jpg" />
                        <p className="title">𝘈𝘤𝘤𝘦𝘴𝘴𝘰𝘳𝘪𝘦𝘴</p>
                        <p className="rating">★★★★★</p>
                        <p className="price">₹99</p>
                    </div>
                </div>

                <button
                    className="shop-more"
                    onClick={() => navigate("/petshop")}
                >
                    Shop More <FaShoppingCart className="shop-icon" />
                </button>

            </section>


            {/* -----5th par --- */}


            <div className="testimonials scroll-animate">

                <div className="testimonial-heading">
                    <LuPawPrint className="testimonial-icon" />
                    <span>𝐓𝐞𝐬𝐭𝐢𝐦𝐨𝐧𝐢𝐚𝐥𝐬 </span>
                </div>

                {/* <h4 className="section-tag"> <LuPawPrint /> 𝐓𝐞𝐬𝐭𝐢𝐦𝐨𝐧𝐢𝐚𝐥𝐬 </h4> */}
                <h2>
                    𝑾𝒉𝒂𝒕 𝑶𝒖𝒓 𝑪𝒖𝒔𝒕𝒐𝒎𝒆𝒓𝒔 𝑺𝒂𝒚 <br />𝑨𝒃𝒐𝒖𝒕 𝑼𝒔
                </h2>


                <div className="cards">
                    {currentCards.map((item, index) => (
                        <div className="card" key={index}>
                            <div className="card-header">
                                <img src={item.img} alt={item.name} />
                                <div>
                                    <h4>{item.name}</h4>
                                    <p>{item.title}</p>
                                </div>
                            </div>

                            <hr />

                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>


                            <p className="desc">"{item.desc}"</p>
                        </div>
                    ))}
                </div>
                <div className="dots">
                    {[0, 1, 2].map((i) => (
                        <span
                            key={i}
                            className={`dot ${slide === i ? "active" : ""}`}
                            onClick={() => setSlide(i)}
                        ></span>
                    ))}
                </div>

            </div>



            {/* ---6th par--- */}



            <footer className="footer">
                {/* TOP FLOATING IMAGE */}

                <section className="newsletter-wrapper">
                    <div className="newsletter-box scroll-animate">
                        {/* LEFT IMAGE */}
                        <div className="newsletter-image ">
                            <img src="https://designingmedia.com/pawsh/wp-content/uploads/2023/02/Girl-holding-puppy-footer-img.png" alt="dog" />
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="newsletter-content">
                            <span className="newsletter-tag">NEWS LETTER</span>
                            <h2>
                                Subscribe To Our <br /> <span className="news"> <h2>Newsletter</h2></span>
                            </h2>

                            <div className="newsletter-input">
                                <input type="email" placeholder="Enter Your Email:" />
                                <button className="sn">Subscribe Now</button>
                            </div>
                            <p className="newsp">Please provide a valide e-mail address.</p>
                        </div>
                    </div>
                </section>

                {/* <div className="footer-top-image">
                    <img src="https://designingmedia.com/pawsh/wp-content/uploads/2023/02/Girl-holding-puppy-footer-img.png" alt="dog" />
                </div> */}

                <div className="footer-container scroll-animate">
                    {/* COLUMN 1 */}
                    <div className="footer-col fc">
                        <div>
                            <img id="pawzyicon"
                                src="https://cdn-icons-png.flaticon.com/512/1076/1076928.png"
                                alt="paw"
                                className="paw-icon"
                            />
                            <span id="pawzy">ραωƶყ</span>
                        </div>
                        <p className="pawpa">
                            🇦🇹 🇴🇺🇷 🇻🇪🇹🇪🇷🇮🇳🇦🇷🇾 🇨🇱🇮🇳🇮🇨, 🇼🇪 🇵🇷🇮🇴🇷🇮🇹🇮🇿🇪 🇾🇴🇺🇷 🇵🇪🇹’🇸 🇭🇪🇦🇱🇹🇭 🇼🇮🇹🇭  🇨🇦🇷🇪 🇦🇳🇩 🇪🇽🇵🇪🇷🇹 🇹🇷🇪🇦🇹🇲🇪🇳🇹. 🇫🇷🇴🇲 🇷🇴🇺🇹🇮🇳🇪 🇨🇭🇪🇨🇰-🇺🇵🇸 🇹🇴 🇪🇲🇪🇷🇬🇪🇳🇨🇾 🇸🇪🇷🇻🇮🇨🇪🇸, 🇼🇪 🇪🇳🇸🇺🇷🇪 🇾🇴🇺🇷 🇫🇺🇷🇷🇾 🇫🇷🇮🇪🇳🇩 🇷🇪🇨🇪🇮🇻🇪🇸.
                        </p>

                        <div className="footer-phone">
                            <TfiHeadphoneAlt className="phone-icon"/>
                            <div>
                                <strong>+５６８９ ２５８９ ６３２５</strong> <br />
                                <span>𝖦𝗈𝗍 𝖰𝗎𝖾𝗌𝗍𝗂𝗈𝗇𝗌? 𝖢𝖺𝗅𝗅 𝗎𝗌 24/7</span>
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 2 */}
                    <div className="footer-col">
                        <h4>ᴡᴏʀᴋɪɴɢ ʜᴏᴜʀꜱ</h4>
                        <p>
                            <strong>🇲🇴🇳🇩🇦🇾 – 🇸🇦🇹🇺🇷🇩🇦🇾</strong>
                            <br />
                            12:00 🇵🇲 – 14:45 🇵🇲
                        </p>

                        <p>
                            <strong>🇸🇺🇳🇩🇦🇾 – 🇹🇭🇺🇷🇸🇩🇦🇾</strong>
                            <br />
                            17:30 🇵🇲 – 00:00 🇵🇲
                        </p>

                        <p>
                            <strong>🇫🇷🇮🇩🇦🇾 – 🇸🇦🇹🇺🇷🇩🇦🇾</strong>
                            <br />
                            17:30 🇵🇲 – 00:00 🇵🇲
                        </p>
                    </div>

                    {/* COLUMN 3 */}
                    <div id="nav"className="footer-col">
                        <h4>ɴᴀᴠɪɢᴀᴛɪᴏɴ</h4>
                        <ul>
                            <li onClick={() => navigate ("/")}>🇭🇴🇲🇪</li>
                            <li onClick={() => navigate ("/about")}>🇦🇧🇴🇺🇹 🇺🇸</li>
                            <li onClick={() => navigate ("/petshop")}>🇸🇭🇴🇵🇸</li>
                            <li onClick={() => navigate ("/ordersummary")}>🇴🇷🇩🇪🇷🇸</li>
                            <li onClick={() => navigate ("/contact")}>🇨🇴🇳🇹🇦🇨🇹 </li>
                            <li onClick={() => navigate ("/cart")}>🇨🇦🇷🇹</li>
                        </ul>
                    </div>

                    {/* COLUMN 4 */}
                    <div id="cont" className="footer-col">
                        <h4>ᴄᴏɴᴛᴀᴄᴛ ᴜꜱ</h4>
                        <p>
                            <strong>🇦🇩🇩🇷🇪🇸🇸 :</strong>
                            <br />
                            121 𝘒𝘪𝘯𝘨 𝘚𝘵𝘳𝘦𝘦𝘵 𝘔𝘦𝘭𝘣𝘰𝘶𝘳𝘯𝘦,
                            <br />
                            3000, 𝘐𝘯𝘥𝘪𝘢                      </p>

                        <p>
                            <strong>🇪🇲🇦🇮🇱 :</strong>
                            <br />
                         𝚒𝚗𝚏𝚘@𝚙𝚊𝚠𝚣𝚢𝚙𝚎𝚝𝚌𝚊𝚛𝚎.𝚌𝚘𝚖
                        </p>

                        <div className="footer-social">
                            <span>
                                <FaFacebookF />
                            </span>
                            <span>
                                <FaTwitter />
                            </span>
                            <span>
                                <FaInstagram />
                            </span>
                        </div>
                    </div>
                </div>

                {/* BOTTOM LINE */}
                <div className="footer-bottom">
                                 𝙲𝚘𝚙𝚢𝚛𝚒𝚐𝚑𝚝 © 𝙿𝚊𝚠𝚣𝚢 2024. 𝙰𝚕𝚕 𝚛𝚒𝚐𝚑𝚝𝚜 𝚛𝚎𝚜𝚎𝚛𝚟𝚎𝚍
                </div>
            </footer>
        </>

    );
};

export default HomePage;


