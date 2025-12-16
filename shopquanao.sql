-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 20, 2025 lúc 06:17 PM
-- Phiên bản máy phục vụ: 10.4.24-MariaDB
-- Phiên bản PHP: 8.1.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `shopquanao`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `anh`
--

CREATE TABLE `anh` (
  `MaAnh` int(11) NOT NULL,
  `MaSP` int(11) DEFAULT NULL,
  `DuongDanHinhAnh` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `anh`
--

INSERT INTO `anh` (`MaAnh`, `MaSP`, `DuongDanHinhAnh`, `createdAt`, `updatedAt`) VALUES
(1, 1, '/images/aothun1_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(2, 1, '/images/aothun1_2.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(3, 2, '/images/aothun2_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(4, 3, '/images/jean1_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(5, 4, '/images/jean2_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(6, 5, '/images/khoac1_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(7, 6, '/images/hoodie1_1.jpg', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(10, 8, '/images/somi2_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(11, 9, '/images/vay1_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(13, 11, '/images/short1_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(14, 12, '/images/short2_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(15, 13, '/images/khoacnu1_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(16, 14, '/images/khoacnu2_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(17, 15, '/images/sport1_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(18, 16, '/images/sport2_1.jpg', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(19, 1, 'files-1762494573334-815077007.jpg', '2025-11-07 05:49:33', '2025-11-07 05:49:33'),
(20, 1, 'files-1762494573337-406186859.png', '2025-11-07 05:49:33', '2025-11-07 05:49:33'),
(21, 7, 'files-1762502941812-901118648.jpg', '2025-11-07 08:09:01', '2025-11-07 08:09:01'),
(22, 7, 'files-1762502941813-97554716.png', '2025-11-07 08:09:01', '2025-11-07 08:09:01'),
(23, 8, 'files-1762706353441-774556425.jpg', '2025-11-09 16:39:13', '2025-11-09 16:39:13'),
(24, 8, 'files-1762706353443-119209221.jpg', '2025-11-09 16:39:13', '2025-11-09 16:39:13'),
(25, 8, 'files-1762706353444-985314625.jpg', '2025-11-09 16:39:13', '2025-11-09 16:39:13'),
(26, 8, 'files-1762706353446-776626365.jpg', '2025-11-09 16:39:13', '2025-11-09 16:39:13'),
(27, 21, 'files-1762765309530-880671838.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(28, 21, 'files-1762765309534-227958134.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(29, 21, 'files-1762765309537-118408891.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(30, 21, 'files-1762765309541-181107526.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(31, 21, 'files-1762765309544-515161479.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(32, 21, 'files-1762765309548-971689860.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(33, 21, 'files-1762765309551-481341004.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(34, 21, 'files-1762765309555-223120180.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(35, 21, 'files-1762765309558-187229088.jpg', '2025-11-10 09:01:49', '2025-11-10 09:01:49'),
(36, 21, 'files-1762765356624-387532647.jpg', '2025-11-10 09:02:36', '2025-11-10 09:02:36'),
(37, 22, 'files-1762766052946-221932832.jpg', '2025-11-10 09:14:12', '2025-11-10 09:14:12'),
(38, 22, 'files-1762766052950-316121948.jpg', '2025-11-10 09:14:12', '2025-11-10 09:14:12'),
(39, 22, 'files-1762766052956-384891992.jpg', '2025-11-10 09:14:12', '2025-11-10 09:14:12'),
(40, 22, 'files-1762766052960-902219752.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(41, 22, 'files-1762766052964-139356930.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(42, 22, 'files-1762766052969-878627079.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(43, 22, 'files-1762766052974-227962371.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(44, 22, 'files-1762766052977-371491018.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(45, 22, 'files-1762766052981-356204300.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(46, 22, 'files-1762766052985-618270588.jpg', '2025-11-10 09:14:13', '2025-11-10 09:14:13'),
(47, 22, 'files-1762766068297-230219960.jpg', '2025-11-10 09:14:28', '2025-11-10 09:14:28'),
(48, 22, 'files-1762766068301-990380448.jpg', '2025-11-10 09:14:28', '2025-11-10 09:14:28'),
(49, 22, 'files-1762766068308-682961752.jpg', '2025-11-10 09:14:28', '2025-11-10 09:14:28'),
(50, 23, 'files-1762766376970-238613818.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(51, 23, 'files-1762766376974-115659411.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(52, 23, 'files-1762766376978-134379627.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(53, 23, 'files-1762766376982-781489130.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(54, 23, 'files-1762766376985-351071084.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(55, 23, 'files-1762766376988-494449131.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(56, 23, 'files-1762766376992-735360575.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(57, 23, 'files-1762766376995-79652767.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(58, 23, 'files-1762766377000-556214946.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(59, 23, 'files-1762766377003-454271547.jpg', '2025-11-10 09:19:37', '2025-11-10 09:19:37'),
(60, 24, 'files-1762774365002-630602554.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(61, 24, 'files-1762774365007-17458636.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(62, 24, 'files-1762774365010-164094753.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(63, 24, 'files-1762774365014-390796934.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(64, 24, 'files-1762774365018-589887243.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(65, 24, 'files-1762774365022-726377284.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(66, 24, 'files-1762774365026-399717961.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(67, 24, 'files-1762774365030-282033395.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(68, 24, 'files-1762774365035-582020846.jpg', '2025-11-10 11:32:45', '2025-11-10 11:32:45'),
(69, 24, 'files-1762774374514-378020374.jpg', '2025-11-10 11:32:54', '2025-11-10 11:32:54'),
(70, 24, 'files-1762774374519-678074163.jpg', '2025-11-10 11:32:54', '2025-11-10 11:32:54'),
(71, 24, 'files-1762774374524-966160682.jpg', '2025-11-10 11:32:54', '2025-11-10 11:32:54'),
(72, 35, 'files-1762774448101-879696576.jpg', '2025-11-10 11:34:08', '2025-11-10 11:34:08'),
(73, 35, 'files-1762774448105-379234608.jpg', '2025-11-10 11:34:08', '2025-11-10 11:34:08'),
(74, 35, 'files-1762774448110-289985512.jpg', '2025-11-10 11:34:08', '2025-11-10 11:34:08'),
(75, 35, 'files-1762774448114-411943705.jpg', '2025-11-10 11:34:08', '2025-11-10 11:34:08'),
(76, 33, 'files-1762774719863-802848689.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(77, 33, 'files-1762774719870-114267197.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(78, 33, 'files-1762774719873-650414164.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(79, 33, 'files-1762774719878-752219854.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(80, 33, 'files-1762774719882-336636923.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(81, 33, 'files-1762774719888-294430717.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(82, 33, 'files-1762774719892-752011283.jpg', '2025-11-10 11:38:39', '2025-11-10 11:38:39'),
(83, 32, 'files-1763058021569-403596736.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(84, 32, 'files-1763058021576-391025155.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(85, 32, 'files-1763058021581-976381657.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(86, 32, 'files-1763058021586-228797514.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(87, 32, 'files-1763058021592-755986692.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(88, 32, 'files-1763058021598-781980777.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(89, 32, 'files-1763058021603-543029369.jpg', '2025-11-13 18:20:21', '2025-11-13 18:20:21'),
(93, 33, 'files-1763058961487-808100047.jpg', '2025-11-13 18:36:01', '2025-11-13 18:36:01'),
(98, 31, 'files-1763059321147-769212243.jpg', '2025-11-13 18:42:01', '2025-11-13 18:42:01'),
(99, 31, 'files-1763059321152-639997617.jpg', '2025-11-13 18:42:01', '2025-11-13 18:42:01'),
(100, 31, 'files-1763059321158-865417806.jpg', '2025-11-13 18:42:01', '2025-11-13 18:42:01'),
(101, 31, 'files-1763059321164-724367354.jpg', '2025-11-13 18:42:01', '2025-11-13 18:42:01'),
(102, 31, 'files-1763059321170-57480027.jpg', '2025-11-13 18:42:01', '2025-11-13 18:42:01'),
(103, 30, 'files-1763059644729-654912141.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(104, 30, 'files-1763059644735-798992206.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(105, 30, 'files-1763059644742-403823143.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(106, 30, 'files-1763059644747-188343478.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(107, 30, 'files-1763059644754-979505977.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(108, 30, 'files-1763059644760-949219373.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(109, 30, 'files-1763059644763-619322132.jpg', '2025-11-13 18:47:24', '2025-11-13 18:47:24'),
(110, 29, 'files-1763060145910-140003064.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(111, 29, 'files-1763060145915-545499661.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(112, 29, 'files-1763060145920-440845590.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(113, 29, 'files-1763060145928-664557892.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(114, 29, 'files-1763060145934-596049805.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(115, 29, 'files-1763060145940-720080440.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(116, 29, 'files-1763060145947-961628179.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(117, 29, 'files-1763060145955-333968056.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(118, 29, 'files-1763060145962-168011252.jpg', '2025-11-13 18:55:45', '2025-11-13 18:55:45'),
(119, 27, 'files-1763063063219-238053374.jpg', '2025-11-13 19:44:23', '2025-11-13 19:44:23'),
(120, 27, 'files-1763063063227-571136838.jpg', '2025-11-13 19:44:23', '2025-11-13 19:44:23'),
(121, 27, 'files-1763063063231-799191163.jpg', '2025-11-13 19:44:23', '2025-11-13 19:44:23'),
(122, 27, 'files-1763063063235-968436916.jpg', '2025-11-13 19:44:23', '2025-11-13 19:44:23'),
(123, 27, 'files-1763063063241-887231212.jpg', '2025-11-13 19:44:23', '2025-11-13 19:44:23'),
(124, 28, 'files-1763063177671-599626814.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(125, 28, 'files-1763063177676-690994548.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(126, 28, 'files-1763063177682-507401783.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(127, 28, 'files-1763063177689-147616992.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(128, 28, 'files-1763063177694-235938143.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(129, 28, 'files-1763063177699-308346193.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(130, 28, 'files-1763063177704-804157823.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(131, 28, 'files-1763063177710-10360659.jpg', '2025-11-13 19:46:17', '2025-11-13 19:46:17'),
(132, 26, 'files-1763063441223-183008579.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(133, 26, 'files-1763063441230-768211837.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(134, 26, 'files-1763063441235-838030963.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(135, 26, 'files-1763063441240-284289522.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(136, 26, 'files-1763063441244-104183140.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(137, 26, 'files-1763063441248-4151264.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(138, 26, 'files-1763063441252-940967312.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(139, 26, 'files-1763063441257-920729292.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(140, 26, 'files-1763063441262-955226771.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41'),
(141, 26, 'files-1763063441266-905471560.jpg', '2025-11-13 19:50:41', '2025-11-13 19:50:41');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_don_hang`
--

CREATE TABLE `chi_tiet_don_hang` (
  `MaDH` int(11) NOT NULL,
  `MaSSM` int(11) NOT NULL,
  `SoLuongMua` int(11) DEFAULT NULL,
  `DonGiaMua` decimal(12,2) DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chi_tiet_don_hang`
--

INSERT INTO `chi_tiet_don_hang` (`MaDH`, `MaSSM`, `SoLuongMua`, `DonGiaMua`, `createdAt`, `updatedAt`) VALUES
(1, 1, 2, '150000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(1, 5, 1, '350000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(2, 4, 1, '190000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(3, 70, 1, '370000.00', '2025-11-13 23:13:46', '2025-11-13 23:13:46'),
(4, 77, 1, '380000.00', '2025-11-13 23:31:12', '2025-11-13 23:31:12'),
(5, 70, 1, '370000.00', '2025-11-14 01:33:35', '2025-11-14 01:33:35'),
(6, 70, 2, '370000.00', '2025-11-14 01:39:56', '2025-11-14 01:39:56'),
(6, 83, 1, '380000.00', '2025-11-14 01:39:56', '2025-11-14 01:39:56'),
(7, 94, 1, '300000.00', '2025-11-14 02:00:06', '2025-11-14 02:00:06');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_khuyen_mai`
--

CREATE TABLE `chi_tiet_khuyen_mai` (
  `MaKM` int(11) NOT NULL,
  `MaSP` int(11) NOT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chi_tiet_khuyen_mai`
--

INSERT INTO `chi_tiet_khuyen_mai` (`MaKM`, `MaSP`, `createdAt`, `updatedAt`) VALUES
(1, 1, '2025-11-09 16:59:25', '2025-11-09 16:59:25'),
(1, 2, '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(1, 3, '2025-11-09 16:59:25', '2025-11-09 16:59:25'),
(1, 4, '2025-11-09 16:59:25', '2025-11-09 16:59:25'),
(1, 7, '2025-11-07 07:27:50', '2025-11-07 07:27:50'),
(1, 8, '2025-11-07 07:27:50', '2025-11-07 07:27:50'),
(2, 1, '2025-11-07 07:27:38', '2025-11-07 07:27:38'),
(2, 2, '2025-11-07 07:27:22', '2025-11-07 07:27:22'),
(2, 4, '2025-11-07 07:27:38', '2025-11-07 07:27:38'),
(2, 6, '2025-11-07 07:27:38', '2025-11-07 07:27:38'),
(2, 7, '2025-11-07 07:27:38', '2025-11-07 07:27:38'),
(2, 8, '2025-11-07 07:27:38', '2025-11-07 07:27:38'),
(2, 21, '2025-11-10 11:28:52', '2025-11-10 11:28:52'),
(2, 22, '2025-11-10 11:28:52', '2025-11-10 11:28:52'),
(2, 23, '2025-11-10 11:28:52', '2025-11-10 11:28:52'),
(2, 29, '2025-11-10 11:28:08', '2025-11-10 11:28:08'),
(2, 30, '2025-11-10 11:28:08', '2025-11-10 11:28:08'),
(2, 31, '2025-11-10 11:28:08', '2025-11-10 11:28:08'),
(2, 32, '2025-11-10 11:28:08', '2025-11-10 11:28:08');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danh_gia`
--

CREATE TABLE `danh_gia` (
  `MaSP` int(11) NOT NULL,
  `MaKH` int(11) NOT NULL,
  `SoSao` int(11) DEFAULT NULL,
  `NX_KichThuoc` text COLLATE utf8_unicode_ci DEFAULT NULL,
  `NX_ChatLieu` text COLLATE utf8_unicode_ci DEFAULT NULL,
  `BinhLuan` text COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `danh_gia`
--

INSERT INTO `danh_gia` (`MaSP`, `MaKH`, `SoSao`, `NX_KichThuoc`, `NX_ChatLieu`, `BinhLuan`, `createdAt`, `updatedAt`) VALUES
(1, 1, 3, 'Vừa người', 'Mềm mịn', 'Áo đẹp, đúng mô tả', '2025-10-22 15:15:30', '2025-11-06 19:22:03'),
(3, 2, 5, 'Hơi chật', 'Dày dặn', 'Quần jean ổn', '2025-10-22 15:15:30', '2025-11-06 19:27:03'),
(6, 1, 5, 'Chuẩn size', 'Ấm áp', 'Hoodie đẹp, chất lượng tốt', '2025-10-22 15:15:30', '2025-11-06 19:26:38');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danh_muc`
--

CREATE TABLE `danh_muc` (
  `MaDM` int(11) NOT NULL,
  `TenDM` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `DanhMucCha` int(11) DEFAULT NULL,
  `SoLuotTimKiem` int(11) DEFAULT 0,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `danh_muc`
--

INSERT INTO `danh_muc` (`MaDM`, `TenDM`, `DanhMucCha`, `SoLuotTimKiem`, `createdAt`, `updatedAt`) VALUES
(1, 'Áo thun nam', 12, 120, '2025-10-22 15:15:29', '2025-11-13 17:19:47'),
(3, 'Áo khoác unisex', 12, 60, '2025-10-22 15:15:29', '2025-11-13 17:18:54'),
(4, 'Áo sơ mi nam', 12, 95, '2025-10-22 15:17:09', '2025-11-13 17:19:28'),
(6, 'Quần short nam', 11, 60, '2025-10-22 15:17:09', '2025-11-13 17:19:01'),
(11, 'Quần Nam', 0, 0, '2025-11-13 17:18:25', '2025-11-13 17:18:25'),
(12, 'Áo Nam', 0, 0, '2025-11-13 17:18:32', '2025-11-13 17:18:32');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dia_chi`
--

CREATE TABLE `dia_chi` (
  `MaDC` int(11) NOT NULL,
  `MaKH` int(11) NOT NULL,
  `TinhThanh` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `QuanHuyen` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `PhuongXa` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `DiaChi` varchar(500) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MacDinh` int(1) NOT NULL DEFAULT 0,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `don_hang`
--

CREATE TABLE `don_hang` (
  `MaDH` int(11) NOT NULL,
  `NgayDat` date DEFAULT NULL,
  `TrangThai` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MaNV` int(11) DEFAULT NULL,
  `MaPTTT` int(11) DEFAULT NULL,
  `MaKH` int(11) DEFAULT NULL,
  `HoTenNguoiNhan` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `SoDTNguoiNhan` varchar(15) COLLATE utf8_unicode_ci DEFAULT NULL,
  `DiaChiNhanHang` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `TongTien` decimal(12,2) DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `don_hang`
--

INSERT INTO `don_hang` (`MaDH`, `NgayDat`, `TrangThai`, `MaNV`, `MaPTTT`, `MaKH`, `HoTenNguoiNhan`, `SoDTNguoiNhan`, `DiaChiNhanHang`, `TongTien`, `createdAt`, `updatedAt`) VALUES
(1, '2025-10-21', 'Hoàn thành', 1, 1, 1, 'Nguyen An', '0912345678', 'Hà Nội', '650000.00', '2025-10-22 15:15:30', '2025-11-10 14:04:59'),
(2, '2025-10-22', 'Đang xử lý', 2, 2, 2, 'Tran Bich', '0987654321', 'TP.HCM', '540000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(3, '2025-11-13', 'Đang giao', NULL, 1, 2, 'Nguyen Van Chung 2', '0333555666', 'ABCDE', '370000.00', '2025-11-13 23:13:46', '2025-11-13 23:15:06'),
(4, '2025-11-13', 'Chờ xử lý', NULL, 1, 6, 'Nguyễn Tuấn Minh', '0988998788', 'thôn Chiến Thắng, xã Đồng Thịnh, Vĩnh Phúc', '380000.00', '2025-11-13 23:31:12', '2025-11-13 23:31:12'),
(5, '2025-11-14', 'Chờ xử lý', NULL, 1, 6, 'Nguyễn Tuấn Minh', '0988998788', '123', '370000.00', '2025-11-14 01:33:35', '2025-11-14 01:33:35'),
(6, '2025-11-14', 'Chờ xử lý', NULL, 1, 6, 'Nguyễn Tuấn Minh', '0988998788', 'ABC', '1120000.00', '2025-11-14 01:39:56', '2025-11-14 01:39:56'),
(7, '2025-11-14', 'Chờ xử lý', NULL, 1, 6, 'Nguyễn Tuấn Minh', '0988998788', 'abc', '300000.00', '2025-11-14 02:00:06', '2025-11-14 02:00:06');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `gio_hang`
--

CREATE TABLE `gio_hang` (
  `MaGH` int(11) NOT NULL,
  `MaKH` int(11) DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `gio_hang`
--

INSERT INTO `gio_hang` (`MaGH`, `MaKH`, `createdAt`, `updatedAt`) VALUES
(1, 1, '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(3, 4, '2025-11-04 15:14:26', '2025-11-04 15:14:26'),
(4, 3, '2025-11-10 13:37:24', '2025-11-10 13:37:24'),
(5, 5, '2025-11-13 23:19:19', '2025-11-13 23:19:19'),
(10, 6, '2025-11-15 12:19:11', '2025-11-15 12:19:11');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `gio_hang_chi_tiet`
--

CREATE TABLE `gio_hang_chi_tiet` (
  `MaGH` int(11) NOT NULL,
  `MaSSM` int(11) NOT NULL,
  `SoLuongChonMua` int(11) DEFAULT NULL,
  `DonGiaMua` decimal(12,2) DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `gio_hang_chi_tiet`
--

INSERT INTO `gio_hang_chi_tiet` (`MaGH`, `MaSSM`, `SoLuongChonMua`, `DonGiaMua`, `createdAt`, `updatedAt`) VALUES
(1, 1, 2, '150000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(1, 5, 1, '350000.00', '2025-10-22 15:15:30', '2025-10-22 15:15:30'),
(3, 1, 1, '150000.00', '2025-11-04 15:14:26', '2025-11-04 15:14:26'),
(3, 21, 1, '300000.00', '2025-11-09 16:53:59', '2025-11-09 16:53:59'),
(4, 25, 7, '320000.00', '2025-11-10 13:37:24', '2025-11-10 14:00:56'),
(4, 53, 1, '320000.00', '2025-11-10 13:37:54', '2025-11-10 13:39:08'),
(4, 54, 7, '320000.00', '2025-11-10 13:37:43', '2025-11-10 13:41:21'),
(4, 63, 1, '390000.00', '2025-11-10 14:06:13', '2025-11-10 14:06:48'),
(5, 70, 1, '370000.00', '2025-11-13 23:19:19', '2025-11-13 23:19:19'),
(10, 90, 5, '380000.00', '2025-11-15 12:19:11', '2025-11-15 12:32:11'),
(10, 91, 1, '380000.00', '2025-11-15 12:32:47', '2025-11-15 12:32:47');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khach_hang`
--

CREATE TABLE `khach_hang` (
  `MaKH` int(11) NOT NULL,
  `SoDienThoai` varchar(15) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Ho` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Ten` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `GioiTinh` varchar(10) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Email` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MatKhau` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `TrangThai` tinyint(4) DEFAULT 1,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `khach_hang`
--

INSERT INTO `khach_hang` (`MaKH`, `SoDienThoai`, `Ho`, `Ten`, `GioiTinh`, `Email`, `MatKhau`, `TrangThai`, `createdAt`, `updatedAt`) VALUES
(1, '0912345678', 'Nguyen', 'An', 'Nam', 'an@gmail.com', '$2b$10$scNRkax91X47dsPL7bJZsOEhgGdnwd2OgMUwW1E8jVe041c8/YFQ.', 1, '2025-10-22 15:15:29', '2025-11-06 19:42:33'),
(2, '0333555666', 'Nguyen', 'Van Chung 2', 'Nam', 'ngvc@gmail.com', '$2b$10$9W8r2lRvoWj5209PLQdi4.v77KNMlHT1u26jPUFAji47yKg9662Ry', 1, '2025-10-22 15:15:29', '2025-11-07 06:46:53'),
(3, '0333555666', 'Nguyen Van', 'An', 'Nam', 'nguyenvana@gmail.com', '$2b$10$scNRkax91X47dsPL7bJZsOEhgGdnwd2OgMUwW1E8jVe041c8/YFQ.', 1, '2025-10-23 10:16:48', '2025-11-06 19:42:51'),
(4, '0388555666', 'Nguyễn Văn ', 'Bình', 'Nam', 'nguyenvanb@gmail.com', '$2b$10$zQx7fQyNPXtYk.qUSddEw.FWBGwhHvOOHvA040BZVRmeHCoTCkbla', 1, '2025-11-04 09:51:25', '2025-11-06 19:42:50'),
(5, '0222333555', 'Trần', 'Tuấn Anh', 'Nam', 'trantuananh@gmail.com', '$2b$10$ZeMtY.y7sWeAnOW/3f3TrOkwlHJscWeU7vir76ofWqfIYfwKASVR.', 1, '2025-11-13 23:19:04', '2025-11-13 23:19:04'),
(6, '0988998788', 'Nguyễn', 'Tuấn Minh', 'Nam', 'TuanMinh@gmail.com', '$2b$10$BgparDTDVgqr.NBIpp8GNuT/rOxfW6w2rNT97oY.b8kOWpWG1A1jm', 1, '2025-11-13 23:25:36', '2025-11-13 23:25:36');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khuyen_mai`
--

CREATE TABLE `khuyen_mai` (
  `MaKM` int(11) NOT NULL,
  `TenChuongTrinh` varchar(150) COLLATE utf8_unicode_ci DEFAULT NULL,
  `PhanTramKM` int(11) DEFAULT NULL,
  `GiaKM` decimal(12,2) DEFAULT NULL,
  `NgayBatDau` date DEFAULT NULL,
  `NgayKetThuc` date DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `khuyen_mai`
--

INSERT INTO `khuyen_mai` (`MaKM`, `TenChuongTrinh`, `PhanTramKM`, `GiaKM`, `NgayBatDau`, `NgayKetThuc`, `createdAt`, `updatedAt`) VALUES
(1, 'Sale mùa thu', 20, '10000.00', '2025-10-01', '2025-10-31', '2025-10-22 15:15:29', '2025-11-06 17:44:17'),
(2, 'Flash Sale Cuối Tuần', 15, '0.00', '2025-10-20', '2025-10-27', '2025-10-22 15:15:29', '2025-10-22 15:15:29');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `kich_co`
--

CREATE TABLE `kich_co` (
  `MaKichCo` int(11) NOT NULL,
  `TenKichCo` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MoTa` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `kich_co`
--

INSERT INTO `kich_co` (`MaKichCo`, `TenKichCo`, `MoTa`, `createdAt`, `updatedAt`) VALUES
(1, 'S', 'Nhỏ', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(2, 'M', 'Trung bình', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(3, 'L', 'Lớn', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(4, 'XL', 'Rộng', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(5, 'XXL', 'Rất rộng', '2025-10-22 15:17:09', '2025-10-22 15:17:09'),
(6, 'XS', 'Rất nhỏ', '2025-10-22 15:17:09', '2025-10-22 15:17:09');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `mau`
--

CREATE TABLE `mau` (
  `MaMau` int(11) NOT NULL,
  `TenMau` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `HinhAnh` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `mau`
--

INSERT INTO `mau` (`MaMau`, `TenMau`, `HinhAnh`, `createdAt`, `updatedAt`) VALUES
(24, 'Đen', 'HinhAnh-1763055215179-845370428.jpg', '2025-11-13 17:33:35', '2025-11-13 18:02:37'),
(25, 'Trắng', 'HinhAnh-1763055239660-89001666.jpg', '2025-11-13 17:33:59', '2025-11-13 18:02:25'),
(26, 'Nâu', 'HinhAnh-1763055252047-744433813.jpg', '2025-11-13 17:34:12', '2025-11-13 18:02:09'),
(27, 'Xanh Nhạt', 'HinhAnh-1763058153135-799794145.jpg', '2025-11-13 18:22:33', '2025-11-13 18:32:28'),
(28, 'Xanh Đậm', 'HinhAnh-1763058170873-544364190.jpg', '2025-11-13 18:22:50', '2025-11-13 18:32:15'),
(29, 'Đen', 'HinhAnh-1763058194351-751540247.jpg', '2025-11-13 18:23:14', '2025-11-13 18:32:03'),
(30, 'Xanh', 'HinhAnh-1763058810245-984886135.jpg', '2025-11-13 18:33:30', '2025-11-13 18:36:24'),
(31, 'Hồng', 'HinhAnh-1763058887159-423303045.jpg', '2025-11-13 18:34:47', '2025-11-13 18:36:30'),
(32, 'Tím', 'HinhAnh-1763058898829-138270819.jpg', '2025-11-13 18:34:58', '2025-11-13 18:36:38'),
(33, 'Trắng', 'HinhAnh-1763059140092-14368221.jpg', '2025-11-13 18:39:00', '2025-11-13 18:39:09'),
(34, 'Đen', 'HinhAnh-1763059162279-469400601.jpg', '2025-11-13 18:39:22', '2025-11-13 18:39:27'),
(35, 'Vàng', 'HinhAnh-1763059197460-277286995.jpg', '2025-11-13 18:39:57', '2025-11-13 18:39:57'),
(36, 'Xám', 'HinhAnh-1763059536302-449845883.jpg', '2025-11-13 18:45:36', '2025-11-13 18:45:36'),
(37, 'Trắng', 'HinhAnh-1763059550332-691390942.jpg', '2025-11-13 18:45:50', '2025-11-13 18:46:14'),
(38, 'Xanh', 'HinhAnh-1763059565799-12769840.jpg', '2025-11-13 18:46:05', '2025-11-13 18:46:09'),
(39, 'Đen', 'HinhAnh-1763059966307-775028786.jpg', '2025-11-13 18:52:46', '2025-11-13 18:54:57'),
(40, 'Xanh Đậm', 'HinhAnh-1763060053115-158745007.jpg', '2025-11-13 18:54:13', '2025-11-13 18:55:01'),
(41, 'Xanh Trung', 'HinhAnh-1763060064119-917933201.jpg', '2025-11-13 18:54:24', '2025-11-13 18:54:24'),
(42, 'Xanh Nhạt', 'HinhAnh-1763060078107-476390979.jpg', '2025-11-13 18:54:38', '2025-11-13 18:54:48'),
(43, 'Trắng', 'HinhAnh-1763063039701-646005448.jpg', '2025-11-13 19:43:59', '2025-11-13 19:44:04'),
(44, 'Be', 'HinhAnh-1763063191571-626282267.jpg', '2025-11-13 19:46:31', '2025-11-13 19:46:31'),
(45, 'Xanh', 'HinhAnh-1763063200712-863188564.jpg', '2025-11-13 19:46:40', '2025-11-13 19:46:45'),
(46, 'Kẻ Be', 'HinhAnh-1763063218821-338655730.jpg', '2025-11-13 19:46:58', '2025-11-13 19:46:58'),
(47, 'NaVy', 'HinhAnh-1763063235103-220903122.jpg', '2025-11-13 19:47:15', '2025-11-13 19:47:15'),
(48, 'Kẻ Xanh', 'HinhAnh-1763063248344-749634483.jpg', '2025-11-13 19:47:28', '2025-11-13 19:47:28'),
(49, 'Trắng', 'HinhAnh-1763063475213-864707924.jpg', '2025-11-13 19:51:15', '2025-11-13 19:52:00'),
(50, 'Be', 'HinhAnh-1763063485638-794344061.jpg', '2025-11-13 19:51:25', '2025-11-13 19:51:56'),
(51, 'Nâu', 'HinhAnh-1763063497845-94818718.jpg', '2025-11-13 19:51:37', '2025-11-13 19:51:52'),
(52, 'Đen', 'HinhAnh-1763063505447-485034547.jpg', '2025-11-13 19:51:45', '2025-11-13 19:51:49');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `nhan_vien`
--

CREATE TABLE `nhan_vien` (
  `MaNV` int(11) NOT NULL,
  `HoTen` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `SoDT` varchar(15) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Email` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MatKhau` varchar(255) COLLATE utf8_unicode_ci NOT NULL,
  `DiaChi` varchar(255) COLLATE utf8_unicode_ci DEFAULT NULL,
  `SoCanCuocCD` varchar(20) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Quyen` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `TrangThai` tinyint(4) DEFAULT 1,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `nhan_vien`
--

INSERT INTO `nhan_vien` (`MaNV`, `HoTen`, `SoDT`, `Email`, `MatKhau`, `DiaChi`, `SoCanCuocCD`, `Quyen`, `TrangThai`, `createdAt`, `updatedAt`) VALUES
(1, 'Le Van Cuong', '0909988776', 'admin@gmail.com', '$2b$10$zQx7fQyNPXtYk.qUSddEw.FWBGwhHvOOHvA040BZVRmeHCoTCkbla', 'Hà Nội', '0123456789', 'admin', 1, '2025-10-22 15:15:29', '2025-11-10 00:24:55'),
(2, 'Nguyen Thi Hoa', '0901122334', 'hoa@shop.com', '$2b$10$zQx7fQyNPXtYk.qUSddEw.FWBGwhHvOOHvA040BZVRmeHCoTCkbla', 'TP.HCM', '0987654321', 'nhanvien', 1, '2025-10-22 15:15:29', '2025-11-05 19:09:20');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `phuong_thuc_thanh_toan`
--

CREATE TABLE `phuong_thuc_thanh_toan` (
  `MaPTTT` int(11) NOT NULL,
  `TenPTTT` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `phuong_thuc_thanh_toan`
--

INSERT INTO `phuong_thuc_thanh_toan` (`MaPTTT`, `TenPTTT`, `createdAt`, `updatedAt`) VALUES
(1, 'COD - Thanh toán khi nhận hàng', '2025-10-22 15:15:29', '2025-10-22 15:15:29'),
(2, 'Chuyển khoản ngân hàng', '2025-10-22 15:15:29', '2025-10-22 15:15:29');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `san_pham`
--

CREATE TABLE `san_pham` (
  `MaSP` int(11) NOT NULL,
  `MaDM` int(11) DEFAULT NULL,
  `TenSP` varchar(150) COLLATE utf8_unicode_ci DEFAULT NULL,
  `Mau` varchar(50) COLLATE utf8_unicode_ci DEFAULT NULL,
  `MoTa` text COLLATE utf8_unicode_ci DEFAULT NULL,
  `ChatLieu` varchar(100) COLLATE utf8_unicode_ci DEFAULT NULL,
  `GiaGoc` decimal(12,2) DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `san_pham`
--

INSERT INTO `san_pham` (`MaSP`, `MaDM`, `TenSP`, `Mau`, `MoTa`, `ChatLieu`, `GiaGoc`, `createdAt`, `updatedAt`) VALUES
(21, 1, 'Áo Thun Typo Print​​​​​​​ Cotton 1903', 'Mau-1762765244855-791563006.jpg', 'Áo Thun Typo Print Cotton 1903\r\n\r\nKIỂU DÁNG: Regular fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Cotton compact\r\nVải mềm mịn, thoáng mát, hạn chế bám bụi, chống nhăn và co giãn 4 chiều thoải mái\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Họa tiết typo in tinh tế – điểm nhấn gọn gàng, trẻ trung mà không phô trương.\r\n- 2 tone màu kinh điển: Đen / Trắng – outfit nào cũng “auto đẹp”.\r\n- Dễ dàng phối với bất kì mẫu quần nào để có một look đồ hoàn hảo.', 'Cotton compact', '320000.00', '2025-11-10 08:58:06', '2025-11-10 09:00:44'),
(22, 1, 'Áo Thun Leaf Print Cotton 1902', 'Mau-1762765687542-923055843.jpg', 'Áo Thun Leaf Print Cotton 1902\r\n\r\nKIỂU DÁNG: Regular fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Cotton compact\r\nVải mềm mịn, thoáng mát, hạn chế bám bụi, chống nhăn và co giãn 4 chiều thoải mái\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Chi tiết in lá tối giản trên ngực – điểm nhấn tinh tế, khác biệt mà không phô trương.\r\n- Bảng màu basic: Đen / Trắng / Be / Navy – dễ phối, mặc mùa nào cũng chuẩn.\r\n- Dễ dàng phối với bất kì mẫu quần nào để có một look đồ hoàn hảo.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Tốt nhất nên giặt tay, nhiệt độ thích hợp là từ 30 - 40 độ giúp áo được giặt sạch mà không lo hư tổn\r\n- Tránh sấy nóng\r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải \r\n- Không nên sử dụng chất giặt tẩy. \r\n- Sử dụng nước xả làm mềm vải, mẹo giặt này như một bước phục hồi sợi vải trong quá trình giặt nhiều lần sợi vải bị khô cứng, H2T khuyên dùng để áo polo mềm mại hơn.\r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n- Tránh phơi với ánh nắng trực tiếp', 'Cotton compact', '320000.00', '2025-11-10 09:08:07', '2025-11-10 09:08:07'),
(23, 1, 'Áo Thun Cộc Tay B-line Tee 1897', 'Mau-1762766244907-329404477.jpg', 'Áo Thun B-line Tee 1897\r\n\r\nKIỂU DÁNG: Regular Fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Cotton Poly\r\nChất liệu Cotton Poly cao cấp – mềm mịn, thấm hút tốt, bề mặt có vân chìm gân nhẹ độc đáo, tạo hiệu ứng ánh sáng khi di chuyển.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Họa tiết vân chuyển chìm nổi độc đáo, càng nhìn kỹ càng thấy sự khác biệt\r\n- Bảng màu trung tính – trắng, đen, olive… dễ phối với short kaki, denim hay quần vải\r\n- Tag may chữ B lạ mắt tạo điểm nhấn nhẹ nhàng trên áo.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Tốt nhất nên giặt tay, nhiệt độ thích hợp là từ 30 - 40 độ giúp áo được giặt sạch mà không lo hư tổn\r\n- Tránh sấy nóng\r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải \r\n- Không nên sử dụng chất giặt tẩy. \r\n- Sử dụng nước xả làm mềm vải, mẹo giặt này như một bước phục hồi sợi vải trong quá trình giặt nhiều lần sợi vải bị khô cứng, H2T khuyên dùng để áo polo mềm mại hơn.\r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n- Tránh phơi với ánh nắng trực tiếp', 'Cotton Poly', '320000.00', '2025-11-10 09:17:24', '2025-11-10 09:17:24'),
(24, 1, 'Áo Thun Amsterdam Cotton Compact 1886', 'Mau-1762766588703-193041538.jpg', 'Áo Thun Amsterdam Cotton Compact 1886\r\n\r\nKIỂU DÁNG: Regular fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Cotton compact\r\nVải mềm mịn, thoáng mát, hạn chế bám bụi, chống nhăn và co giãn 4 chiều thoải mái\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Thêu hình nghệ thuật – hình xe đạp – biểu tượng của sự tự do, nhịp sống chậm rãi và đầy cá tính\r\n- 2 màu dễ phối: Đen & Trắng – mix cùng quần jeans, short hay kaki đều chuẩn gu\r\n- Dễ dàng phối với bất kì mẫu quần nào để có một look đồ hoàn hảo.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Tốt nhất nên giặt tay, nhiệt độ thích hợp là từ 30 - 40 độ giúp áo được giặt sạch mà không lo hư tổn\r\n- Tránh sấy nóng\r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải \r\n- Không nên sử dụng chất giặt tẩy. \r\n- Sử dụng nước xả làm mềm vải, mẹo giặt này như một bước phục hồi sợi vải trong quá trình giặt nhiều lần sợi vải bị khô cứng, H2T khuyên dùng để áo polo mềm mại hơn.\r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n- Tránh phơi với ánh nắng trực tiếp', 'Cotton compact', '320000.00', '2025-11-10 09:23:08', '2025-11-10 09:23:08'),
(25, 1, 'Áo Thun Interlock Basic 1885', 'Mau-1762766697424-328723796.jpg', 'Áo Thun Interlock Basic 1885\r\n\r\nKIỂU DÁNG: Regular fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Interlock Cotton\r\nVải Interlock Cotton cao cấp với bề mặt mịn lì, co giãn tốt, giữ dáng sau nhiều lần giặt.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Thiết kế tối giản – trơn toàn bộ, chỉ nhấn nhẹ bằng họa tiết chữ nhỏ ở vạt áo\r\n- 4 màu dễ phối và trending: Đen, Trắng, Be và Xanh navy – mix cùng quần jeans, short hay kaki đều chuẩn gu\r\n- Dễ dàng phối với bất kì mẫu quần nào để có một look đồ hoàn hảo.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Tốt nhất nên giặt tay, nhiệt độ thích hợp là từ 30 - 40 độ giúp áo được giặt sạch mà không lo hư tổn\r\n- Tránh sấy nóng\r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải \r\n- Không nên sử dụng chất giặt tẩy. \r\n- Sử dụng nước xả làm mềm vải, mẹo giặt này như một bước phục hồi sợi vải trong quá trình giặt nhiều lần sợi vải bị khô cứng, H2T khuyên dùng để áo polo mềm mại hơn.\r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n- Tránh phơi với ánh nắng trực tiếp', 'Interlock Cotton', '295000.00', '2025-11-10 09:24:57', '2025-11-10 09:24:57'),
(26, 1, 'Áo Thun Cotton lạnh 1883', 'Mau-1762766982661-43178252.jpg', 'Áo Thun Cotton lạnh 1883\r\n\r\nKIỂU DÁNG: Regular fit\r\nPhom áo vừa vặn, không quá rộng cũng không ôm sát, phù hợp nhiều dáng người\r\n\r\nCHẤT LIỆU: Cotton lạnh\r\nVải cotton tự nhiên pha rayon & spandex – mịn màng, đứng form, thấm hút tốt, mặc nguyên ngày vẫn dễ chịu\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Họa tiết thêu mini – nét tinh nghịch nhỏ xíu bên ngực trái, đủ để tạo điểm nhấn\r\n- Chất liệu cotton lạnh cao cấp sờ vào là thấy mát lạnh\r\n- Dễ dàng phối với bất kì mẫu quần nào để có một look đồ hoàn hảo.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Tốt nhất nên giặt tay, nhiệt độ thích hợp là từ 30 - 40 độ giúp áo được giặt sạch mà không lo hư tổn\r\n- Tránh sấy nóng\r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải \r\n- Không nên sử dụng chất giặt tẩy. \r\n- Sử dụng nước xả làm mềm vải, mẹo giặt này như một bước phục hồi sợi vải trong quá trình giặt nhiều lần sợi vải bị khô cứng, H2T khuyên dùng để áo polo mềm mại hơn.\r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n- Tránh phơi với ánh nắng trực tiếp', 'Cotton lạnh', '300000.00', '2025-11-10 09:29:42', '2025-11-10 09:29:42'),
(27, 4, 'Áo Sơ Mi Dài Tay 1912', 'Mau-1762767197648-948094330.jpg', 'Áo Sơ Mi Trắng Dài Tay 1912\r\n\r\nKIỂU DÁNG: Regular fit\r\nSơ mi phom dáng ôm vừa vặn, thoải mái, chuẩn dáng công sở\r\n\r\nCHẤT LIỆU: vải Modal \r\n\r\n- Vải mịn, sờ mướt tay, ít nhăn nhàu và dễ dàng là phẳng\r\n\r\n- Thấm hút mồ hôi tốt giúp điều hoà thân nhiệt từ bên trong, tạo độ thoáng khí mang lại cảm giác mát mẻ và thoải mái khi mặc \r\n\r\n- Vải có độ bền cao, không bai xù trong quá trình sử dụng.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Mang phong cách nam tính, lịch lãm, dòng sơ mi này ra đời với sứ mệnh mang đến vẻ đẹp đơn giản nhất, basic nhất và phải thật thoải mái khi sử dụng.\r\n\r\n- Thiết kế cổ đức semi spread gọn gàng, chỉn chu\r\n\r\n- Nẹp liền đơn giản, thanh lịch\r\n\r\n- Tà lượn thời trang dễ dàng sơ vin và kết hợp với các trang phục khác.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Giặt áo với nước thường, không sử dụng nước nóng trên 40 độ\r\n- Tốt nhất nên giặt tay. Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải hoặc sử dụng túi giặt\r\n- Không nên sử dụng chất giặt tẩy. \r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n\r\n- Hạn chế tối đa dùng máy sấy để làm khô vải, vì điều đó sẽ khiến sợi vải bị co lại làm co rút sợi vải, gây mất phom dáng.\r\n- Khi phơi lộn trái và không phơi trực tiếp dưới ánh nắng mặt trời.', 'Vải Modal', '380000.00', '2025-11-10 09:33:17', '2025-11-10 09:33:17'),
(28, 4, 'Áo Sơ Mi Linen Dài Tay 1900', 'Mau-1762767301925-568441440.jpg', 'Áo Sơ Mi Linen Dài Tay 1900\r\n\r\nKIỂU DÁNG: Regular\r\n\r\nPhom áo rộng rãi, thoải mái giúp ae trông tự tin và phóng khoáng hơn.\r\n\r\nCHẤT LIỆU: vải linen                             \r\n\r\n- Thấm hút mồ hôi, khô nhanh, thoáng khí, êm dịu trên bề mặt da.\r\n\r\n- Chất vải thân thiện môi trường, càng sử dụng càng tăng độ bền.\r\n\r\n- Sợi vải được xử lí kỹ, ít thô, ít nhăn, dễ dàng bảo quản.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n\r\n- Chất liệu linen kết hợp form áo regular fit mang đến 1 giao diện lịch sự nhưng vẫn đầy chất thơ\r\n\r\n- Tiện dụng trong mọi hoàn cảnh, dễ dàng phối cùng mọi outfit ae mong muốn\r\n\r\n- Gam màu nhã nhặn, tươi mát, cực tôn da, có tính linh hoạt cho nhiều outfits.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n\r\n- Giặt sản phẩm bằng nước lạnh vì vải đũi rất dễ bị co rút và nhăn nhúm khi giặt bằng nước nóng.\r\n- Hạn chế giặt với hóa chất mạnh làm sạch.\r\n- Không nên giặt quần áo đũi với các sản phẩm thời trang cầu kì khác : như có móc, có khóa cứng, có nhiều họa tiết…sẽ làm ảnh hưởng đến sợi vải đũi.\r\n-  Máy giặt sẽ làm quần áo vải đũi nhanh hỏng, rách, xô dịch đường dệt vải (vì vải đũi là 100% tự nhiên). Nếu bạn không thể giặt bằng tay thì bạn nên cho vào túi lưới trước khi cho vào máy giặt.\r\n- Là, ủi ở nhiệt độ trung bình.\r\n- Không phơi trực tiếp dưới ánh nắng gắt.\r\n- Giặt xong nên giũ mạnh để tránh/giảm nhăn.', 'vải linen ', '380000.00', '2025-11-10 09:35:01', '2025-11-10 09:35:01'),
(29, 4, 'Áo Sơ Mi Denim 1898', 'Mau-1762773090407-384474874.jpg', 'KIỂU DÁNG: Regular fit\r\nSơ mi phom regular ôm vừa, thoải mái, siêu nịnh dáng, mặc đơn hoặc khoác ngoài đều phù hợp.\r\n\r\nCHẤT LIỆU: denim\r\n- Chất vải có độ dày vừa phải, không gây bí nóng\r\n\r\n- Vải trải qua quá trình xử lý hiện đại nên mềm mại, dễ chịu.\r\n\r\n- Có khả năng thấm hút tốt, thoáng khí, độ bền cao, giữ phom cực tốt\r\n\r\n- Hạn chế tối đa bai nhão, bay màu\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Chi tiết hai túi ngực thêm phần cá tính, bụi bặm cho thiết kế.\r\n\r\n- Thiết kế trẻ trung có thể kết hợp mặc đi bất cứ đâu\r\n- Có thể diện đơn hoặc mặc khoác ngoài, giúp ae đa dạng phong cách.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Không nên chà mạnh bằng bàn chải có sợi cứng. \r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ ở nhiệt độ thường.\r\n- Chỉ sử dụng chất tẩy không chứa Clo\r\n- Không nên ngâm chung với trang phục ra bị màu, giặt mặt trái với đồ có màu tương tự\r\n- Sấy ở nhiệt độ thấp, ủi ở nhiệt độ không quá 150 độ C', 'denim', '380000.00', '2025-11-10 11:11:30', '2025-11-10 11:11:30'),
(30, 4, 'Áo Sơ Mi Oxford 1867', 'Mau-1762773193999-345165213.jpg', 'Áo Sơ Mi Oxford 1867\r\n\r\nKIỂU DÁNG: Slim fit\r\nSơ mi phom dáng ôm vừa vặn, thoải mái, chuẩn dáng công sở\r\n\r\nCHẤT LIỆU: Vải Oxford chính phẩm\r\n\r\n- Mềm mịn, đồng đều, mát da, ít nhăn nhàu và dễ dàng là phẳng\r\n\r\n- Vải có độ bền cao, không bai xù trong quá trình sử dụng.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Mang phong cách nam tính, lịch lãm, dòng sơ mi này ra đời với sứ mệnh mang đến vẻ đẹp đơn giản nhất, basic nhất và phải thật thoải mái khi sử dụng.\r\n\r\n- Đã xử lý chống co rút – giặt máy thoải mái, không lo biến dạng\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Giặt áo với nước thường, không sử dụng nước nóng trên 40 độ\r\n- Tốt nhất nên giặt tay. Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải hoặc sử dụng túi giặt\r\n- Không nên sử dụng chất giặt tẩy. \r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n\r\n- Hạn chế tối đa dùng máy sấy để làm khô vải, vì điều đó sẽ khiến sợi vải bị co lại làm co rút sợi vải, gây mất phom dáng.\r\n- Khi phơi lộn trái và không phơi trực tiếp dưới ánh nắng mặt trời.', 'Vải Oxford chính phẩm', '380000.00', '2025-11-10 11:13:14', '2025-11-10 11:13:14'),
(31, 4, 'Áo Sơ Mi Kaki 1874', 'Mau-1762773287426-691717689.jpg', 'Áo Sơ Mi Kaki 1874\r\n\r\nKIỂU DÁNG: Regular Fit\r\n\r\nÁo phom regular fit đảm bảo mang đến cho ae vẻ ngoài thoải mái, năng động, dễ dàng phối đồ.\r\n\r\nCHẤT LIỆU: Kaki ( 41% linen& 59% viscose )\r\n\r\nChất vải siêu mát, thoáng và ít nhăn. Đặc biệt, qua nhiều lần giặt, chất thô đũi càng trở nên mềm mại hơn.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n\r\n- Thiết kế 2 túi hộp có nắp đậy bản to nam tính và khoẻ khoắn. Detail label may tỉ mỉ trên nẹp áo tạo điểm nhấn tinh tế.\r\n\r\n- Detail label may tỉ mỉ trên nẹp áo tạo điểm nhấn tinh tế.\r\n\r\n- Màu sắc nhã nhặn, dễ dàng phối với bất kì loại quần nào để có một look đồ thanh lịch, thời trang.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n\r\n- Không ngâm trong chất tẩy rửa quá lâu sẽ làm phai, bạc màu vải.\r\n\r\n- Phân loại trước khi giặt để tránh tình trạng phai màu từ quần áo khác sang.\r\n\r\n- Phơi áo tại nơi thông thoáng, nhiều gió, tránh phơi trực tiếp dưới ánh mặt trời.\r\n\r\n- Không là với nhiệt độ cao.', 'Kaki ( 41% linen& 59% viscose )', '380000.00', '2025-11-10 11:14:47', '2025-11-10 11:14:47'),
(32, 4, 'Áo Sơ Mi Denim Shirt Two Pocket 1857', 'Mau-1762773379195-657500297.jpg', 'Áo Sơ Mi Denim Shirt Two Pocket 1857\r\n\r\nKIỂU DÁNG: Regular fit\r\nSơ mi phom regular ôm vừa, thoải mái, siêu nịnh dáng, mặc đơn hoặc khoác ngoài đều phù hợp.\r\n\r\nCHẤT LIỆU: denim\r\n- Chất vải có độ dày vừa phải, không gây bí nóng\r\n\r\n- Vải trải qua quá trình xử lý hiện đại nên mềm mại, dễ chịu.\r\n\r\n- Có khả năng thấm hút tốt, thoáng khí, độ bền cao, giữ phom cực tốt\r\n\r\n- Hạn chế tối đa bai nhão, bay màu\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Chi tiết hai túi ngực thêm phần cá tính, bụi bặm cho thiết kế.\r\n\r\n- Thiết kế trẻ trung có thể kết hợp mặc đi bất cứ đâu\r\n- Bốn gam màu dễ mặc, dễ phối\r\n- Có thể diện đơn hoặc mặc khoác ngoài, giúp ae đa dạng phong cách.\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Không nên chà mạnh bằng bàn chải có sợi cứng. \r\n- Nếu giặt máy, nên chọn chế độ giặt nhẹ ở nhiệt độ thường.\r\n- Chỉ sử dụng chất tẩy không chứa Clo\r\n- Không nên ngâm chung với trang phục ra bị màu, giặt mặt trái với đồ có màu tương tự\r\n- Sấy ở nhiệt độ thấp, ủi ở nhiệt độ không quá 150 độ C', 'denim', '370000.00', '2025-11-10 11:16:19', '2025-11-10 11:16:19'),
(33, 4, 'Áo Sơ Mi Hoạ Tiết Sọc Dọc Vertical Stripes 1647', 'Mau-1762773622035-76920098.jpg', 'Áo Sơ Mi Hoạ Tiết Sọc Dọc Vertical Stripes 1647\r\nKIỂU DÁNG: Slim Fit\r\nSơ mi phom dáng Slimfit ôm vừa vặn, không cần may đo, chuẩn dáng công sở\r\n\r\nCHẤT LIỆU: 100% cotton\r\n\r\n- Bề mặt vải mềm mát, ít nhăn nhàu và dễ dàng là phẳng\r\n\r\n- Thấm hút mồ hôi tốt giúp điều hoà thân nhiệt từ bên trong, tạo độ thoáng khí mang lại cảm giác mát mẻ và thoải mái khi mặc \r\n\r\n- Vải có độ bền cao, không bai xù trong quá trình sử dụng.\r\n\r\nĐẶC ĐIỂM NỔI BẬT\r\n- Mang phong cách nam tính, lịch lãm, dòng sơ mi này ra đời với sứ mệnh mang đến vẻ đẹp đơn giản nhất, basic nhất và phải thật thoải mái khi sử dụng.\r\n\r\n- Hoạ tiết sọc dọc trẻ trung, hiện đại rất biết cách chiều lòng các hình thể khó tính.\r\n\r\n- Thiết kế cổ đức semi spread gọn gàng, chỉn chu\r\n\r\n- Nẹp liền đơn giản, thanh lịch\r\n\r\nHƯỚNG DẪN BẢO QUẢN\r\n- Giặt áo với nước thường, không sử dụng nước nóng trên 40 độ\r\n- Tốt nhất nên giặt tay. Nếu giặt máy, nên chọn chế độ giặt nhẹ, phù hợp với chất vải hoặc sử dụng túi giặt\r\n- Không nên sử dụng chất giặt tẩy. \r\n- Không nên ngâm chung với trang phục ra bị màu. \r\n\r\n- Hạn chế tối đa dùng máy sấy để làm khô vải, vì điều đó sẽ khiến sợi vải bị co lại làm co rút sợi vải, gây mất phom dáng.\r\n- Khi phơi lộn trái và không phơi trực tiếp dưới ánh nắng mặt trời.', '100% cotton', '390000.00', '2025-11-10 11:20:22', '2025-11-10 11:20:22');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `san_pham_size_mau`
--

CREATE TABLE `san_pham_size_mau` (
  `MaSSM` int(11) NOT NULL,
  `MaSP` int(11) DEFAULT NULL,
  `MaKichCo` int(11) DEFAULT NULL,
  `MaMau` int(11) DEFAULT NULL,
  `SoLuongCon` int(11) DEFAULT 0,
  `HinhAnh` text COLLATE utf8_unicode_ci DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `san_pham_size_mau`
--

INSERT INTO `san_pham_size_mau` (`MaSSM`, `MaSP`, `MaKichCo`, `MaMau`, `SoLuongCon`, `HinhAnh`, `createdAt`, `updatedAt`) VALUES
(66, 23, 1, 24, 5, '', '2025-11-13 18:07:09', '2025-11-13 18:07:09'),
(68, 23, 2, 26, 5, '', '2025-11-13 18:07:59', '2025-11-13 18:07:59'),
(69, 23, 3, 25, 5, '', '2025-11-13 18:11:17', '2025-11-13 18:11:17'),
(70, 32, 4, 27, 1, '', '2025-11-13 18:31:14', '2025-11-14 01:39:56'),
(71, 32, 5, 28, 5, '', '2025-11-13 18:31:27', '2025-11-13 18:31:27'),
(72, 32, 6, 29, 5, '', '2025-11-13 18:31:46', '2025-11-13 18:31:46'),
(73, 33, 2, 30, 5, '', '2025-11-13 18:35:16', '2025-11-13 18:35:16'),
(74, 33, 4, 31, 5, '', '2025-11-13 18:35:28', '2025-11-13 18:35:28'),
(75, 33, 4, 32, 5, '', '2025-11-13 18:35:41', '2025-11-13 18:35:41'),
(76, 31, 1, 34, 5, '', '2025-11-13 18:40:26', '2025-11-13 18:41:01'),
(77, 31, 2, 33, 4, '', '2025-11-13 18:40:35', '2025-11-13 23:31:12'),
(78, 31, 4, 35, 5, '', '2025-11-13 18:41:18', '2025-11-13 18:41:18'),
(79, 30, 4, 36, 5, '', '2025-11-13 18:47:54', '2025-11-13 18:47:54'),
(80, 30, 4, 37, 5, '', '2025-11-13 18:48:06', '2025-11-13 18:48:06'),
(81, 30, 4, 38, 5, '', '2025-11-13 18:48:24', '2025-11-13 18:48:24'),
(82, 29, 2, 39, 5, '', '2025-11-13 18:56:09', '2025-11-13 18:56:09'),
(83, 29, 3, 40, 4, '', '2025-11-13 18:56:36', '2025-11-14 01:39:56'),
(84, 29, 4, 41, 5, '', '2025-11-13 18:56:55', '2025-11-13 18:56:55'),
(85, 29, 4, 42, 5, '', '2025-11-13 18:57:06', '2025-11-13 18:57:06'),
(86, 27, 1, 43, 5, '', '2025-11-13 19:44:40', '2025-11-13 19:44:40'),
(87, 27, 3, 43, 5, '', '2025-11-13 19:44:52', '2025-11-13 19:44:52'),
(88, 27, 4, 43, 5, '', '2025-11-13 19:45:04', '2025-11-13 19:45:04'),
(89, 28, 1, 44, 5, '', '2025-11-13 19:47:48', '2025-11-13 19:47:48'),
(90, 28, 3, 45, 5, '', '2025-11-13 19:48:00', '2025-11-13 19:48:00'),
(91, 28, 4, 46, 5, '', '2025-11-13 19:48:21', '2025-11-13 19:48:21'),
(92, 28, 5, 47, 5, '', '2025-11-13 19:48:41', '2025-11-13 19:48:41'),
(93, 28, 5, 48, 5, '', '2025-11-13 19:48:53', '2025-11-13 19:48:53'),
(94, 26, 1, 49, 4, '', '2025-11-13 19:52:20', '2025-11-14 02:00:06'),
(95, 26, 2, 50, 5, '', '2025-11-13 19:52:32', '2025-11-13 19:52:32'),
(96, 26, 3, 51, 5, '', '2025-11-13 19:52:45', '2025-11-13 19:52:45'),
(97, 26, 4, 52, 5, '', '2025-11-13 19:53:01', '2025-11-13 19:53:01');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `yeu_thich`
--

CREATE TABLE `yeu_thich` (
  `MaYT` int(11) NOT NULL,
  `MaKH` int(11) NOT NULL,
  `MaSP` int(11) NOT NULL,
  `createdAt` datetime DEFAULT current_timestamp(),
  `updatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `yeu_thich`
--

INSERT INTO `yeu_thich` (`MaYT`, `MaKH`, `MaSP`, `createdAt`, `updatedAt`) VALUES
(17, 6, 28, '2025-11-13 23:44:10', '2025-11-13 23:44:10');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `anh`
--
ALTER TABLE `anh`
  ADD PRIMARY KEY (`MaAnh`),
  ADD KEY `MaSP` (`MaSP`);

--
-- Chỉ mục cho bảng `chi_tiet_don_hang`
--
ALTER TABLE `chi_tiet_don_hang`
  ADD PRIMARY KEY (`MaDH`,`MaSSM`),
  ADD KEY `MaSSM` (`MaSSM`);

--
-- Chỉ mục cho bảng `chi_tiet_khuyen_mai`
--
ALTER TABLE `chi_tiet_khuyen_mai`
  ADD PRIMARY KEY (`MaKM`,`MaSP`),
  ADD KEY `MaSP` (`MaSP`);

--
-- Chỉ mục cho bảng `danh_gia`
--
ALTER TABLE `danh_gia`
  ADD PRIMARY KEY (`MaSP`,`MaKH`),
  ADD KEY `MaKH` (`MaKH`);

--
-- Chỉ mục cho bảng `danh_muc`
--
ALTER TABLE `danh_muc`
  ADD PRIMARY KEY (`MaDM`);

--
-- Chỉ mục cho bảng `dia_chi`
--
ALTER TABLE `dia_chi`
  ADD PRIMARY KEY (`MaDC`),
  ADD KEY `MaKH` (`MaKH`);

--
-- Chỉ mục cho bảng `don_hang`
--
ALTER TABLE `don_hang`
  ADD PRIMARY KEY (`MaDH`),
  ADD KEY `MaNV` (`MaNV`),
  ADD KEY `MaPTTT` (`MaPTTT`),
  ADD KEY `MaKH` (`MaKH`);

--
-- Chỉ mục cho bảng `gio_hang`
--
ALTER TABLE `gio_hang`
  ADD PRIMARY KEY (`MaGH`),
  ADD KEY `MaKH` (`MaKH`);

--
-- Chỉ mục cho bảng `gio_hang_chi_tiet`
--
ALTER TABLE `gio_hang_chi_tiet`
  ADD PRIMARY KEY (`MaGH`,`MaSSM`),
  ADD KEY `MaSSM` (`MaSSM`);

--
-- Chỉ mục cho bảng `khach_hang`
--
ALTER TABLE `khach_hang`
  ADD PRIMARY KEY (`MaKH`);

--
-- Chỉ mục cho bảng `khuyen_mai`
--
ALTER TABLE `khuyen_mai`
  ADD PRIMARY KEY (`MaKM`);

--
-- Chỉ mục cho bảng `kich_co`
--
ALTER TABLE `kich_co`
  ADD PRIMARY KEY (`MaKichCo`);

--
-- Chỉ mục cho bảng `mau`
--
ALTER TABLE `mau`
  ADD PRIMARY KEY (`MaMau`);

--
-- Chỉ mục cho bảng `nhan_vien`
--
ALTER TABLE `nhan_vien`
  ADD PRIMARY KEY (`MaNV`);

--
-- Chỉ mục cho bảng `phuong_thuc_thanh_toan`
--
ALTER TABLE `phuong_thuc_thanh_toan`
  ADD PRIMARY KEY (`MaPTTT`);

--
-- Chỉ mục cho bảng `san_pham`
--
ALTER TABLE `san_pham`
  ADD PRIMARY KEY (`MaSP`),
  ADD KEY `MaDM` (`MaDM`);

--
-- Chỉ mục cho bảng `san_pham_size_mau`
--
ALTER TABLE `san_pham_size_mau`
  ADD PRIMARY KEY (`MaSSM`),
  ADD KEY `MaSP` (`MaSP`),
  ADD KEY `MaKichCo` (`MaKichCo`),
  ADD KEY `MaMau` (`MaMau`);

--
-- Chỉ mục cho bảng `yeu_thich`
--
ALTER TABLE `yeu_thich`
  ADD PRIMARY KEY (`MaYT`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `anh`
--
ALTER TABLE `anh`
  MODIFY `MaAnh` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=142;

--
-- AUTO_INCREMENT cho bảng `danh_muc`
--
ALTER TABLE `danh_muc`
  MODIFY `MaDM` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `dia_chi`
--
ALTER TABLE `dia_chi`
  MODIFY `MaDC` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `don_hang`
--
ALTER TABLE `don_hang`
  MODIFY `MaDH` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `gio_hang`
--
ALTER TABLE `gio_hang`
  MODIFY `MaGH` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `khach_hang`
--
ALTER TABLE `khach_hang`
  MODIFY `MaKH` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `khuyen_mai`
--
ALTER TABLE `khuyen_mai`
  MODIFY `MaKM` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT cho bảng `kich_co`
--
ALTER TABLE `kich_co`
  MODIFY `MaKichCo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `mau`
--
ALTER TABLE `mau`
  MODIFY `MaMau` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=53;

--
-- AUTO_INCREMENT cho bảng `nhan_vien`
--
ALTER TABLE `nhan_vien`
  MODIFY `MaNV` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `phuong_thuc_thanh_toan`
--
ALTER TABLE `phuong_thuc_thanh_toan`
  MODIFY `MaPTTT` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `san_pham`
--
ALTER TABLE `san_pham`
  MODIFY `MaSP` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT cho bảng `san_pham_size_mau`
--
ALTER TABLE `san_pham_size_mau`
  MODIFY `MaSSM` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=98;

--
-- AUTO_INCREMENT cho bảng `yeu_thich`
--
ALTER TABLE `yeu_thich`
  MODIFY `MaYT` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `anh`
--
ALTER TABLE `anh`
  ADD CONSTRAINT `anh_ibfk_1` FOREIGN KEY (`MaSP`) REFERENCES `san_pham` (`MaSP`);

--
-- Các ràng buộc cho bảng `chi_tiet_don_hang`
--
ALTER TABLE `chi_tiet_don_hang`
  ADD CONSTRAINT `chi_tiet_don_hang_ibfk_1` FOREIGN KEY (`MaDH`) REFERENCES `don_hang` (`MaDH`),
  ADD CONSTRAINT `chi_tiet_don_hang_ibfk_2` FOREIGN KEY (`MaSSM`) REFERENCES `san_pham_size_mau` (`MaSSM`);

--
-- Các ràng buộc cho bảng `chi_tiet_khuyen_mai`
--
ALTER TABLE `chi_tiet_khuyen_mai`
  ADD CONSTRAINT `chi_tiet_khuyen_mai_ibfk_1` FOREIGN KEY (`MaKM`) REFERENCES `khuyen_mai` (`MaKM`),
  ADD CONSTRAINT `chi_tiet_khuyen_mai_ibfk_2` FOREIGN KEY (`MaSP`) REFERENCES `san_pham` (`MaSP`);

--
-- Các ràng buộc cho bảng `danh_gia`
--
ALTER TABLE `danh_gia`
  ADD CONSTRAINT `danh_gia_ibfk_1` FOREIGN KEY (`MaSP`) REFERENCES `san_pham` (`MaSP`),
  ADD CONSTRAINT `danh_gia_ibfk_2` FOREIGN KEY (`MaKH`) REFERENCES `khach_hang` (`MaKH`);

--
-- Các ràng buộc cho bảng `dia_chi`
--
ALTER TABLE `dia_chi`
  ADD CONSTRAINT `dia_chi_ibfk_1` FOREIGN KEY (`MaKH`) REFERENCES `khach_hang` (`MaKH`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Các ràng buộc cho bảng `don_hang`
--
ALTER TABLE `don_hang`
  ADD CONSTRAINT `don_hang_ibfk_1` FOREIGN KEY (`MaNV`) REFERENCES `nhan_vien` (`MaNV`),
  ADD CONSTRAINT `don_hang_ibfk_2` FOREIGN KEY (`MaPTTT`) REFERENCES `phuong_thuc_thanh_toan` (`MaPTTT`),
  ADD CONSTRAINT `don_hang_ibfk_3` FOREIGN KEY (`MaKH`) REFERENCES `khach_hang` (`MaKH`);

--
-- Các ràng buộc cho bảng `gio_hang`
--
ALTER TABLE `gio_hang`
  ADD CONSTRAINT `gio_hang_ibfk_1` FOREIGN KEY (`MaKH`) REFERENCES `khach_hang` (`MaKH`);

--
-- Các ràng buộc cho bảng `gio_hang_chi_tiet`
--
ALTER TABLE `gio_hang_chi_tiet`
  ADD CONSTRAINT `gio_hang_chi_tiet_ibfk_1` FOREIGN KEY (`MaGH`) REFERENCES `gio_hang` (`MaGH`),
  ADD CONSTRAINT `gio_hang_chi_tiet_ibfk_2` FOREIGN KEY (`MaSSM`) REFERENCES `san_pham_size_mau` (`MaSSM`);

--
-- Các ràng buộc cho bảng `san_pham`
--
ALTER TABLE `san_pham`
  ADD CONSTRAINT `san_pham_ibfk_1` FOREIGN KEY (`MaDM`) REFERENCES `danh_muc` (`MaDM`);

--
-- Các ràng buộc cho bảng `san_pham_size_mau`
--
ALTER TABLE `san_pham_size_mau`
  ADD CONSTRAINT `san_pham_size_mau_ibfk_1` FOREIGN KEY (`MaSP`) REFERENCES `san_pham` (`MaSP`),
  ADD CONSTRAINT `san_pham_size_mau_ibfk_2` FOREIGN KEY (`MaKichCo`) REFERENCES `kich_co` (`MaKichCo`),
  ADD CONSTRAINT `san_pham_size_mau_ibfk_3` FOREIGN KEY (`MaMau`) REFERENCES `mau` (`MaMau`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
