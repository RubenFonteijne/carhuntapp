-- MySQL dump 10.13  Distrib 9.6.0, for macos26.2 (arm64)
--
-- Host: localhost    Database: cargame
-- ------------------------------------------------------
-- Server version	9.6.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ '11b982be-0f3d-11f1-a124-bca9197f358b:1-398';

--
-- Table structure for table `Account`
--

DROP TABLE IF EXISTS `Account`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Account` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `provider` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `providerAccountId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Account_provider_providerAccountId_key` (`provider`,`providerAccountId`),
  KEY `Account_userId_idx` (`userId`),
  CONSTRAINT `Account_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Account`
--

LOCK TABLES `Account` WRITE;
/*!40000 ALTER TABLE `Account` DISABLE KEYS */;
/*!40000 ALTER TABLE `Account` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Achievement`
--

DROP TABLE IF EXISTS `Achievement`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Achievement` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `key` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameNl` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameEn` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descriptionNl` text COLLATE utf8mb4_unicode_ci,
  `descriptionEn` text COLLATE utf8mb4_unicode_ci,
  `icon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sortOrder` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Achievement_key_key` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Achievement`
--

LOCK TABLES `Achievement` WRITE;
/*!40000 ALTER TABLE `Achievement` DISABLE KEYS */;
INSERT INTO `Achievement` VALUES ('cmlwi07g8003nywo5d1qyzo3d','first_spot','Eerste spot','First spot','Je eerste auto gespot','Spot your first car',NULL,1,'2026-02-21 15:53:19.544'),('cmlwi07gb003oywo5vm83gsf0','spots_10','10 spots','10 spots','10 auto\'s gespot','Spot 10 cars',NULL,2,'2026-02-21 15:53:19.548'),('cmlwi07gd003pywo5ha4u60jl','spots_50','50 spots','50 spots','50 auto\'s gespot','Spot 50 cars',NULL,3,'2026-02-21 15:53:19.549'),('cmlwi07ge003qywo5yane9jll','spots_100','100 spots','100 spots','100 auto\'s gespot','Spot 100 cars',NULL,4,'2026-02-21 15:53:19.551'),('cmlwi07gf003rywo5y1mewkq7','brands_5','5 merken','5 brands','Auto\'s van 5 verschillende merken gespot','Spot cars from 5 different brands',NULL,5,'2026-02-21 15:53:19.552'),('cmlwi07gg003sywo5sxq0en7w','brand_100','Merk compleet','Brand complete','100% van een automerk gespot','Spot 100% of a brand\'s models',NULL,6,'2026-02-21 15:53:19.553'),('cmlwi07gh003tywo5qw2dqzl2','brands_3_100','Drie merken vol','Three brands complete','3 merken op 100%','Complete 3 brands at 100%',NULL,7,'2026-02-21 15:53:19.554'),('cmlwi07gj003uywo5x5wj04vk','streak_7','Week streak','7-day streak','7 dagen achter elkaar minstens 1 spot','Spot at least 1 car for 7 days in a row',NULL,8,'2026-02-21 15:53:19.555'),('cmlwi07gp003vywo5su7sz4kt','featured_spot','Uitgelicht','Featured','Eerste uitgelichte spot gezet','Set your first featured spot',NULL,9,'2026-02-21 15:53:19.561'),('cmlwi07gr003xywo5ywefu8b7','night_spotter','Nachtspotter','Night spotter','Een spot toegevoegd na 22:00','Add a spot after 10 PM',NULL,10,'2026-02-21 15:53:19.564'),('cmlwi07gs003yywo5nwe97g1q','early_bird','Vroege vogel','Early bird','Een spot toegevoegd voor 08:00','Add a spot before 8 AM',NULL,11,'2026-02-21 15:53:19.565');
/*!40000 ALTER TABLE `Achievement` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Brand`
--

DROP TABLE IF EXISTS `Brand`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Brand` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameNl` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameEn` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sortOrder` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Brand_slug_key` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Brand`
--

LOCK TABLES `Brand` WRITE;
/*!40000 ALTER TABLE `Brand` DISABLE KEYS */;
INSERT INTO `Brand` VALUES ('cmlwi07d50000ywo5pipevjmz','audi','Audi','Audi',0,'2026-02-21 15:53:19.433'),('cmlwi07dv000jywo5s5wefyks','bmw','BMW','BMW',1,'2026-02-21 15:53:19.459'),('cmlwi07eb0012ywo5e2u3snqm','ford','Ford','Ford',2,'2026-02-21 15:53:19.475'),('cmlwi07el001fywo5pwhew3nt','mercedes-benz','Mercedes-Benz','Mercedes-Benz',3,'2026-02-21 15:53:19.486'),('cmlwi07ez001wywo5xlu0m090','peugeot','Peugeot','Peugeot',4,'2026-02-21 15:53:19.500'),('cmlwi07fc002bywo5akjychcy','citroen','Citroën','Citroën',5,'2026-02-21 15:53:19.513'),('cmlwi07fl002mywo5jjiwj1wk','volkswagen','Volkswagen','Volkswagen',6,'2026-02-21 15:53:19.522'),('cmlwi07fu0031ywo5sojkjv63','opel','Opel','Opel',7,'2026-02-21 15:53:19.530'),('cmlwi07g0003cywo5phud780o','renault','Renault','Renault',8,'2026-02-21 15:53:19.537'),('cmlwijh2v003no5royjz7a8om','xpeng','XPENG','XPENG',9,'2026-02-21 16:08:18.488'),('cmlwj0a7i003u131d87a8aa3y','alpine','Alpine','Alpine',10,'2026-02-21 16:21:22.734'),('cmlxuq89q0043cfrcpztwti0c','alfa-romeo','Alfa Romeo','Alfa Romeo',11,'2026-02-22 14:37:15.230'),('cmlxuq8a0004scfrc0j8sjn9h','cupra','Cupra','Cupra',12,'2026-02-22 14:37:15.241'),('cmlxuq8ad0057cfrc59qlh3hg','dacia','Dacia','Dacia',13,'2026-02-22 14:37:15.253'),('cmlxuq8ai005icfrcththy2wz','ferrari','Ferrari','Ferrari',14,'2026-02-22 14:37:15.259'),('cmlxuq8aq005zcfrcz6uqdwp9','fiat','Fiat','Fiat',15,'2026-02-22 14:37:15.266'),('cmlxuq8at0068cfrc9mt8mkqf','honda','Honda','Honda',16,'2026-02-22 14:37:15.270'),('cmlxuq8ay006lcfrc61hbpxxw','hyundai','Hyundai','Hyundai',17,'2026-02-22 14:37:15.274'),('cmlxuq8b2006ycfrc08az16iv','jaecoo','Jaecoo','Jaecoo',18,'2026-02-22 14:37:15.279'),('cmlxuq8b40073cfrccitcdeq9','jaguar','Jaguar','Jaguar',19,'2026-02-22 14:37:15.281'),('cmlxuq8b8007gcfrcvs5ym8y2','jeep','Jeep','Jeep',20,'2026-02-22 14:37:15.285'),('cmlxuq8bb007pcfrcsxg2j4jc','kia','Kia','Kia',21,'2026-02-22 14:37:15.288'),('cmlxuq8bf0082cfrcmgvifylb','koenigsegg','Koenigsegg','Koenigsegg',22,'2026-02-22 14:37:15.292'),('cmlxuq8bh0089cfrc2ei0pqiq','lamborghini','Lamborghini','Lamborghini',23,'2026-02-22 14:37:15.294'),('cmlxuq8bk008icfrcct5py3fb','lotus','Lotus','Lotus',24,'2026-02-22 14:37:15.297'),('cmlxuq8bo008tcfrcpncymrf3','maserati','Maserati','Maserati',25,'2026-02-22 14:37:15.300'),('cmlxuq8br0094cfrc7a13z849','mclaren','McLaren','McLaren',26,'2026-02-22 14:37:15.303'),('cmlxuq8bu009fcfrcvbaxcn4k','mini','Mini','Mini',27,'2026-02-22 14:37:15.307'),('cmlxuq8bw009mcfrcy83yhvoy','mitsubishi','Mitsubishi','Mitsubishi',28,'2026-02-22 14:37:15.309'),('cmlxuq8bz009vcfrcitd4otrf','nissan','Nissan','Nissan',29,'2026-02-22 14:37:15.312'),('cmlxuq8c300a8cfrcnng1eg76','pagani','Pagani','Pagani',30,'2026-02-22 14:37:15.316'),('cmlxuq8c500adcfrcoih4w69l','polestar','Polestar','Polestar',31,'2026-02-22 14:37:15.317'),('cmlxuq8c700akcfrcjbevz8n3','porsche','Porsche','Porsche',32,'2026-02-22 14:37:15.319'),('cmlxuq8cb00axcfrc5nb2hxsm','rimac','Rimac','Rimac',33,'2026-02-22 14:37:15.323'),('cmlxuq8cc00b0cfrc7x2d7mz5','rolls-royce','Rolls-Royce','Rolls-Royce',34,'2026-02-22 14:37:15.324'),('cmlxuq8cf00bbcfrclei82q6u','rover','Rover','Rover',35,'2026-02-22 14:37:15.328'),('cmlxuq8ch00bicfrc9v2874l7','seat','Seat','Seat',36,'2026-02-22 14:37:15.330'),('cmlxuq8cl00btcfrccd1150z7','skoda','Škoda','Skoda',37,'2026-02-22 14:37:15.333'),('cmlxuq8cp00c8cfrci0e41a0q','smart','Smart','Smart',38,'2026-02-22 14:37:15.337'),('cmlxuq8cs00chcfrckrita4yz','spyker','Spyker','Spyker',39,'2026-02-22 14:37:15.340'),('cmlxuq8ct00ckcfrc5rov2n6j','subaru','Subaru','Subaru',40,'2026-02-22 14:37:15.341'),('cmlxuq8cw00cvcfrcmsrgty7b','toyota','Toyota','Toyota',41,'2026-02-22 14:37:15.344'),('cmlxuq8d000d8cfrccy1lomwc','volvo','Volvo','Volvo',42,'2026-02-22 14:37:15.348'),('cmlxuq8d300dlcfrcehibwpv0','zeekr','Zeekr','Zeekr',43,'2026-02-22 14:37:15.352'),('cmlxuq8d600dscfrcf3upvei0','zenvo','Zenvo','Zenvo',44,'2026-02-22 14:37:15.354');
/*!40000 ALTER TABLE `Brand` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `DreamGarageSlot`
--

DROP TABLE IF EXISTS `DreamGarageSlot`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `DreamGarageSlot` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slot` int NOT NULL,
  `spotId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `DreamGarageSlot_userId_slot_key` (`userId`,`slot`),
  KEY `DreamGarageSlot_userId_idx` (`userId`),
  KEY `DreamGarageSlot_spotId_fkey` (`spotId`),
  CONSTRAINT `DreamGarageSlot_spotId_fkey` FOREIGN KEY (`spotId`) REFERENCES `Spot` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `DreamGarageSlot_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DreamGarageSlot`
--

LOCK TABLES `DreamGarageSlot` WRITE;
/*!40000 ALTER TABLE `DreamGarageSlot` DISABLE KEYS */;
INSERT INTO `DreamGarageSlot` VALUES ('cmlxqepaw0001iy75bxi7v3d4','cmlwi2yu00000ppmilrbwmsyz',1,'cmlxorsds0007j4kt8d4v6m4a'),('cmlxqepb00003iy75bn1xpn4j','cmlwi2yu00000ppmilrbwmsyz',2,'cmlxv240400011dxgbj7dryp4'),('cmlxqepb20005iy75gzjmppdd','cmlwi2yu00000ppmilrbwmsyz',3,NULL),('cmlxqepb40007iy75j1die5rx','cmlwi2yu00000ppmilrbwmsyz',4,NULL),('cmlxqepb50009iy75xcpmqie0','cmlwi2yu00000ppmilrbwmsyz',5,NULL),('cmlxqepb7000biy758zukoim1','cmlwi2yu00000ppmilrbwmsyz',6,NULL);
/*!40000 ALTER TABLE `DreamGarageSlot` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Follow`
--

DROP TABLE IF EXISTS `Follow`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Follow` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `followerId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `followingId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Follow_followerId_followingId_key` (`followerId`,`followingId`),
  KEY `Follow_followerId_idx` (`followerId`),
  KEY `Follow_followingId_idx` (`followingId`),
  CONSTRAINT `Follow_followerId_fkey` FOREIGN KEY (`followerId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `Follow_followingId_fkey` FOREIGN KEY (`followingId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Follow`
--

LOCK TABLES `Follow` WRITE;
/*!40000 ALTER TABLE `Follow` DISABLE KEYS */;
INSERT INTO `Follow` VALUES ('cmlwlizry0001g9u7wgmruyk9','cmlwk62yi0006sqcnpdbqs5qo','cmlwi2yu00000ppmilrbwmsyz','2026-02-21 17:31:54.910'),('cmlxmu4ud0001azsobvrcmyb7','cmlwi2yu00000ppmilrbwmsyz','cmlwk62yi0006sqcnpdbqs5qo','2026-02-22 10:56:20.485');
/*!40000 ALTER TABLE `Follow` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Like`
--

DROP TABLE IF EXISTS `Like`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Like` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `spotId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Like_spotId_userId_key` (`spotId`,`userId`),
  KEY `Like_spotId_idx` (`spotId`),
  KEY `Like_userId_idx` (`userId`),
  CONSTRAINT `Like_spotId_fkey` FOREIGN KEY (`spotId`) REFERENCES `Spot` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `Like_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Like`
--

LOCK TABLES `Like` WRITE;
/*!40000 ALTER TABLE `Like` DISABLE KEYS */;
INSERT INTO `Like` VALUES ('cmlwpobbb0003gbbzy3k57pbx','cmlwnk7jm000382j201qorj0t','cmlwi2yu00000ppmilrbwmsyz','2026-02-21 19:28:01.608'),('cmlwqktwh0003r4u5aeh1q3a6','cmlwjq6450001sqcnsrd4vqid','cmlwi2yu00000ppmilrbwmsyz','2026-02-21 19:53:18.689'),('cmlwqulvi0007r4u539epbmk0','cmlwqtjdg0005r4u5ssa0dv68','cmlwi2yu00000ppmilrbwmsyz','2026-02-21 20:00:54.847'),('cmlwr0nwa000br4u5obkocp16','cmlwqzvcx0009r4u505397vwt','cmlwi2yu00000ppmilrbwmsyz','2026-02-21 20:05:37.402'),('cmlxnq9f60001j4ktaqh84t0h','cmlwjq6450001sqcnsrd4vqid','cmlwk62yi0006sqcnpdbqs5qo','2026-02-22 11:21:19.411'),('cmlxnxfo10003j4kt998uvx4x','cmlwnk7jm000382j201qorj0t','cmlwk62yi0006sqcnpdbqs5qo','2026-02-22 11:26:54.097');
/*!40000 ALTER TABLE `Like` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Model`
--

DROP TABLE IF EXISTS `Model`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Model` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brandId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameNl` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameEn` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `bodyType` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sortOrder` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Model_brandId_slug_key` (`brandId`,`slug`),
  KEY `Model_brandId_idx` (`brandId`),
  CONSTRAINT `Model_brandId_fkey` FOREIGN KEY (`brandId`) REFERENCES `Brand` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Model`
--

LOCK TABLES `Model` WRITE;
/*!40000 ALTER TABLE `Model` DISABLE KEYS */;
INSERT INTO `Model` VALUES ('cmlwi07dd0002ywo52ohkj9cc','cmlwi07d50000ywo5pipevjmz','a1','A1','A1','hatchback',0,'2026-02-21 15:53:19.441'),('cmlwi07dh0004ywo5cfh8srvs','cmlwi07d50000ywo5pipevjmz','a3','A3','A3','hatchback',1,'2026-02-21 15:53:19.445'),('cmlwi07dj0006ywo5x3znjoxu','cmlwi07d50000ywo5pipevjmz','a4','A4','A4','sedan',2,'2026-02-21 15:53:19.448'),('cmlwi07dl0008ywo56jb3mx29','cmlwi07d50000ywo5pipevjmz','a5','A5','A5','coupe',3,'2026-02-21 15:53:19.449'),('cmlwi07dn000aywo5b401qae6','cmlwi07d50000ywo5pipevjmz','a6','A6','A6','sedan',4,'2026-02-21 15:53:19.451'),('cmlwi07do000cywo5f5ke9w48','cmlwi07d50000ywo5pipevjmz','q2','Q2','Q2','suv',5,'2026-02-21 15:53:19.453'),('cmlwi07dq000eywo5626rzije','cmlwi07d50000ywo5pipevjmz','q3','Q3','Q3','suv',6,'2026-02-21 15:53:19.454'),('cmlwi07ds000gywo55hll9ufr','cmlwi07d50000ywo5pipevjmz','q5','Q5','Q5','suv',7,'2026-02-21 15:53:19.456'),('cmlwi07dt000iywo5h0mjl4jf','cmlwi07d50000ywo5pipevjmz','e-tron','e-tron','e-tron','suv',8,'2026-02-21 15:53:19.458'),('cmlwi07dw000lywo5ki9xdjww','cmlwi07dv000jywo5s5wefyks','1-serie','1-serie','1 Series','hatchback',0,'2026-02-21 15:53:19.461'),('cmlwi07dy000nywo58pzezzub','cmlwi07dv000jywo5s5wefyks','2-serie','2-serie','2 Series','coupe',1,'2026-02-21 15:53:19.462'),('cmlwi07e0000pywo5b7ejkcm5','cmlwi07dv000jywo5s5wefyks','3-serie','3-serie','3 Series','sedan',2,'2026-02-21 15:53:19.464'),('cmlwi07e1000rywo5rrz1yef3','cmlwi07dv000jywo5s5wefyks','4-serie','4-serie','4 Series','coupe',3,'2026-02-21 15:53:19.466'),('cmlwi07e3000tywo5z6u3whix','cmlwi07dv000jywo5s5wefyks','5-serie','5-serie','5 Series','sedan',4,'2026-02-21 15:53:19.467'),('cmlwi07e5000vywo5inf2mthd','cmlwi07dv000jywo5s5wefyks','x1','X1','X1','suv',7,'2026-02-21 15:53:19.469'),('cmlwi07e6000xywo568kspse6','cmlwi07dv000jywo5s5wefyks','x3','X3','X3','suv',8,'2026-02-21 15:53:19.471'),('cmlwi07e8000zywo5gw75jetp','cmlwi07dv000jywo5s5wefyks','x5','X5','X5','suv',9,'2026-02-21 15:53:19.472'),('cmlwi07e90011ywo55crpylfz','cmlwi07dv000jywo5s5wefyks','i4','i4','i4','sedan',6,'2026-02-21 15:53:19.474'),('cmlwi07ec0014ywo5g4q5zsqe','cmlwi07eb0012ywo5e2u3snqm','fiesta','Fiesta','Fiesta','hatchback',0,'2026-02-21 15:53:19.477'),('cmlwi07ee0016ywo5xl6gsgka','cmlwi07eb0012ywo5e2u3snqm','focus','Focus','Focus','hatchback',1,'2026-02-21 15:53:19.478'),('cmlwi07ef0018ywo5ueefa7ds','cmlwi07eb0012ywo5e2u3snqm','puma','Puma','Puma','suv',2,'2026-02-21 15:53:19.480'),('cmlwi07eh001aywo5477u40kq','cmlwi07eb0012ywo5e2u3snqm','kuga','Kuga','Kuga','suv',3,'2026-02-21 15:53:19.481'),('cmlwi07ei001cywo59xq46a95','cmlwi07eb0012ywo5e2u3snqm','mustang','Mustang','Mustang','coupe',4,'2026-02-21 15:53:19.483'),('cmlwi07ek001eywo5durl5s3i','cmlwi07eb0012ywo5e2u3snqm','mondeo','Mondeo','Mondeo','sedan',5,'2026-02-21 15:53:19.484'),('cmlwi07en001hywo581gjabo1','cmlwi07el001fywo5pwhew3nt','a-klasse','A-klasse','A-Class','hatchback',0,'2026-02-21 15:53:19.487'),('cmlwi07eo001jywo53fl69yt5','cmlwi07el001fywo5pwhew3nt','b-klasse','B-klasse','B-Class','hatchback',1,'2026-02-21 15:53:19.489'),('cmlwi07eq001lywo5qq59wrk7','cmlwi07el001fywo5pwhew3nt','c-klasse','C-klasse','C-Class','sedan',2,'2026-02-21 15:53:19.490'),('cmlwi07es001nywo5g4myvy8x','cmlwi07el001fywo5pwhew3nt','e-klasse','E-klasse','E-Class','sedan',3,'2026-02-21 15:53:19.492'),('cmlwi07et001pywo5tsawvhpq','cmlwi07el001fywo5pwhew3nt','s-klasse','S-klasse','S-Class','sedan',4,'2026-02-21 15:53:19.494'),('cmlwi07ev001rywo52ncr1e7i','cmlwi07el001fywo5pwhew3nt','gla','GLA','GLA','suv',5,'2026-02-21 15:53:19.495'),('cmlwi07ew001tywo50d2q5063','cmlwi07el001fywo5pwhew3nt','glc','GLC','GLC','suv',6,'2026-02-21 15:53:19.497'),('cmlwi07ey001vywo5xoxxzgym','cmlwi07el001fywo5pwhew3nt','gle','GLE','GLE','suv',7,'2026-02-21 15:53:19.498'),('cmlwi07f1001yywo5kz7wqive','cmlwi07ez001wywo5xlu0m090','208','208','208','hatchback',0,'2026-02-21 15:53:19.501'),('cmlwi07f20020ywo5rqtvbygu','cmlwi07ez001wywo5xlu0m090','308','308','308','hatchback',1,'2026-02-21 15:53:19.503'),('cmlwi07f40022ywo5b9c3tuan','cmlwi07ez001wywo5xlu0m090','408','408','408','sedan',2,'2026-02-21 15:53:19.504'),('cmlwi07f50024ywo5vqt5mjmg','cmlwi07ez001wywo5xlu0m090','508','508','508','sedan',3,'2026-02-21 15:53:19.506'),('cmlwi07f70026ywo505cx4ceq','cmlwi07ez001wywo5xlu0m090','2008','2008','2008','suv',4,'2026-02-21 15:53:19.507'),('cmlwi07f90028ywo51tc6iwq4','cmlwi07ez001wywo5xlu0m090','3008','3008','3008','suv',5,'2026-02-21 15:53:19.509'),('cmlwi07fb002aywo5yesdkxbs','cmlwi07ez001wywo5xlu0m090','5008','5008','5008','suv',6,'2026-02-21 15:53:19.511'),('cmlwi07fe002dywo5cbhmljnz','cmlwi07fc002bywo5akjychcy','c3','C3','C3','hatchback',0,'2026-02-21 15:53:19.514'),('cmlwi07ff002fywo5rhsicuxg','cmlwi07fc002bywo5akjychcy','c4','C4','C4','hatchback',1,'2026-02-21 15:53:19.516'),('cmlwi07fh002hywo5jzku952p','cmlwi07fc002bywo5akjychcy','c5-aircross','C5 Aircross','C5 Aircross','suv',2,'2026-02-21 15:53:19.517'),('cmlwi07fi002jywo58fbxl8qd','cmlwi07fc002bywo5akjychcy','berlingo','Berlingo','Berlingo','mpv',3,'2026-02-21 15:53:19.519'),('cmlwi07fk002lywo5i3f73iq2','cmlwi07fc002bywo5akjychcy','ami','Ami','Ami','hatchback',4,'2026-02-21 15:53:19.520'),('cmlwi07fm002oywo5nf77qx9m','cmlwi07fl002mywo5jjiwj1wk','polo','Polo','Polo','hatchback',0,'2026-02-21 15:53:19.523'),('cmlwi07fn002qywo5dsep0us6','cmlwi07fl002mywo5jjiwj1wk','golf','Golf','Golf','hatchback',1,'2026-02-21 15:53:19.524'),('cmlwi07fo002sywo59ic7n4zu','cmlwi07fl002mywo5jjiwj1wk','passat','Passat','Passat','sedan',2,'2026-02-21 15:53:19.525'),('cmlwi07fp002uywo5hvwk9txv','cmlwi07fl002mywo5jjiwj1wk','tiguan','Tiguan','Tiguan','suv',3,'2026-02-21 15:53:19.526'),('cmlwi07fr002wywo54ajp5cpn','cmlwi07fl002mywo5jjiwj1wk','t-roc','T-Roc','T-Roc','suv',4,'2026-02-21 15:53:19.527'),('cmlwi07fs002yywo57msj68qc','cmlwi07fl002mywo5jjiwj1wk','id3','ID.3','ID.3','hatchback',5,'2026-02-21 15:53:19.529'),('cmlwi07ft0030ywo5d9wi04ya','cmlwi07fl002mywo5jjiwj1wk','id4','ID.4','ID.4','suv',6,'2026-02-21 15:53:19.530'),('cmlwi07fv0033ywo5i5b4vvuj','cmlwi07fu0031ywo5sojkjv63','corsa','Corsa','Corsa','hatchback',0,'2026-02-21 15:53:19.531'),('cmlwi07fw0035ywo5xg3v428j','cmlwi07fu0031ywo5sojkjv63','astra','Astra','Astra','hatchback',1,'2026-02-21 15:53:19.533'),('cmlwi07fx0037ywo5yh2aa44z','cmlwi07fu0031ywo5sojkjv63','insignia','Insignia','Insignia','sedan',2,'2026-02-21 15:53:19.534'),('cmlwi07fy0039ywo5lyokld60','cmlwi07fu0031ywo5sojkjv63','mokka','Mokka','Mokka','suv',3,'2026-02-21 15:53:19.535'),('cmlwi07fz003bywo51zlze7yj','cmlwi07fu0031ywo5sojkjv63','crossland','Crossland','Crossland','suv',4,'2026-02-21 15:53:19.536'),('cmlwi07g1003eywo5smveyhuz','cmlwi07g0003cywo5phud780o','clio','Clio','Clio','hatchback',0,'2026-02-21 15:53:19.538'),('cmlwi07g2003gywo5akiuk2ok','cmlwi07g0003cywo5phud780o','megane','Megane','Megane','hatchback',1,'2026-02-21 15:53:19.539'),('cmlwi07g3003iywo5w627bxym','cmlwi07g0003cywo5phud780o','captur','Captur','Captur','suv',2,'2026-02-21 15:53:19.540'),('cmlwi07g5003kywo5o2i056ty','cmlwi07g0003cywo5phud780o','kadjar','Kadjar','Kadjar','suv',3,'2026-02-21 15:53:19.541'),('cmlwi07g6003mywo5wzonovr2','cmlwi07g0003cywo5phud780o','zoe','Zoe','Zoe','hatchback',4,'2026-02-21 15:53:19.543'),('cmlwijh2w003po5ro2y41tsfm','cmlwijh2v003no5royjz7a8om','g6','G6','G6','suv',0,'2026-02-21 16:08:18.489'),('cmlwijh2x003ro5rodo1sisvl','cmlwijh2v003no5royjz7a8om','g9','G9','G9','suv',1,'2026-02-21 16:08:18.490'),('cmlwijh2y003to5ro83bkargx','cmlwijh2v003no5royjz7a8om','p7-plus','P7+','P7+','sedan',2,'2026-02-21 16:08:18.491'),('cmlwj0a7j003w131d435slhcm','cmlwj0a7i003u131d87a8aa3y','a110','A110','A110','coupe',0,'2026-02-21 16:21:22.735'),('cmlwj0a7j003y131d7il56ha0','cmlwj0a7i003u131d87a8aa3y','a290','A290','A290','hatchback',1,'2026-02-21 16:21:22.736'),('cmlwj0a7k0040131dyz15fclw','cmlwj0a7i003u131d87a8aa3y','a390','A390','A390','suv',2,'2026-02-21 16:21:22.736'),('cmlxuq88j000vcfrc4dytgv18','cmlwi07dv000jywo5s5wefyks','i3','i3','i3','hatchback',5,'2026-02-22 14:37:15.187'),('cmlxuq89r0045cfrch6upwws4','cmlxuq89q0043cfrcpztwti0c','4c','4C','4C','coupe',0,'2026-02-22 14:37:15.232'),('cmlxuq89s0047cfrcdw9ge0r1','cmlxuq89q0043cfrcpztwti0c','12c','12C','12C','sedan',1,'2026-02-22 14:37:15.232'),('cmlxuq89t0049cfrcux7pzd2u','cmlxuq89q0043cfrcpztwti0c','147','147','147','hatchback',2,'2026-02-22 14:37:15.233'),('cmlxuq89t004bcfrc69y6gqqv','cmlxuq89q0043cfrcpztwti0c','156','156','156','sedan',3,'2026-02-22 14:37:15.234'),('cmlxuq89u004dcfrcxs0hft8g','cmlxuq89q0043cfrcpztwti0c','giulia','Giulia','Giulia','sedan',4,'2026-02-22 14:37:15.235'),('cmlxuq89v004fcfrccvizxfkw','cmlxuq89q0043cfrcpztwti0c','giulietta','Giulietta','Giulietta','hatchback',5,'2026-02-22 14:37:15.235'),('cmlxuq89w004hcfrc621i25ik','cmlxuq89q0043cfrcpztwti0c','gt','GT','GT','coupe',6,'2026-02-22 14:37:15.236'),('cmlxuq89w004jcfrcrmcdauyh','cmlxuq89q0043cfrcpztwti0c','mito','MiTo','MiTo','hatchback',7,'2026-02-22 14:37:15.237'),('cmlxuq89x004lcfrc59wrffxk','cmlxuq89q0043cfrcpztwti0c','spider','Spider','Spider','cabrio',8,'2026-02-22 14:37:15.238'),('cmlxuq89y004ncfrc8s532oy5','cmlxuq89q0043cfrcpztwti0c','stelvio','Stelvio','Stelvio','suv',9,'2026-02-22 14:37:15.238'),('cmlxuq89z004pcfrcg2y53zh8','cmlxuq89q0043cfrcpztwti0c','tipo','Tipo','Tipo','hatchback',10,'2026-02-22 14:37:15.239'),('cmlxuq89z004rcfrck48m81ft','cmlxuq89q0043cfrcpztwti0c','tonale','Tonale','Tonale','suv',11,'2026-02-22 14:37:15.240'),('cmlxuq8a1004ucfrcdj2p9lvr','cmlxuq8a0004scfrc0j8sjn9h','ateca','Ateca','Ateca','suv',0,'2026-02-22 14:37:15.241'),('cmlxuq8a7004wcfrcpqdzu41u','cmlxuq8a0004scfrc0j8sjn9h','born','Born','Born','hatchback',1,'2026-02-22 14:37:15.247'),('cmlxuq8a8004ycfrc7ve94ghs','cmlxuq8a0004scfrc0j8sjn9h','raval','Raval','Raval','hatchback',2,'2026-02-22 14:37:15.249'),('cmlxuq8a90050cfrc3yqv9kzp','cmlxuq8a0004scfrc0j8sjn9h','formentor','Formentor','Formentor','suv',3,'2026-02-22 14:37:15.250'),('cmlxuq8aa0052cfrcpqm0e88n','cmlxuq8a0004scfrc0j8sjn9h','leon','Leon','Leon','hatchback',4,'2026-02-22 14:37:15.250'),('cmlxuq8ab0054cfrclurwrj26','cmlxuq8a0004scfrc0j8sjn9h','tarramar','Tarramar','Tarramar','suv',5,'2026-02-22 14:37:15.251'),('cmlxuq8ac0056cfrc07y65149','cmlxuq8a0004scfrc0j8sjn9h','tavascan','Tavascan','Tavascan','suv',6,'2026-02-22 14:37:15.252'),('cmlxuq8ad0059cfrcyo72fxgm','cmlxuq8ad0057cfrc59qlh3hg','sandero','Sandero','Sandero','hatchback',0,'2026-02-22 14:37:15.254'),('cmlxuq8ae005bcfrc5x1radzm','cmlxuq8ad0057cfrc59qlh3hg','duster','Duster','Duster','suv',1,'2026-02-22 14:37:15.255'),('cmlxuq8af005dcfrc2epuezy3','cmlxuq8ad0057cfrc59qlh3hg','logan','Logan','Logan','sedan',2,'2026-02-22 14:37:15.256'),('cmlxuq8ag005fcfrcq5gk6y39','cmlxuq8ad0057cfrc59qlh3hg','spring','Spring','Spring','hatchback',3,'2026-02-22 14:37:15.257'),('cmlxuq8ah005hcfrcpquhp0bc','cmlxuq8ad0057cfrc59qlh3hg','jogger','Jogger','Jogger','mpv',4,'2026-02-22 14:37:15.258'),('cmlxuq8aj005kcfrc17tsdrxc','cmlxuq8ai005icfrcththy2wz','roma','Roma','Roma','coupe',0,'2026-02-22 14:37:15.260'),('cmlxuq8ak005mcfrcfw61yuy0','cmlxuq8ai005icfrcththy2wz','purosangue','Puro Sangue','Purosangue','suv',1,'2026-02-22 14:37:15.260'),('cmlxuq8al005ocfrcfkgu1hr4','cmlxuq8ai005icfrcththy2wz','sf90','SF90','SF90','coupe',2,'2026-02-22 14:37:15.261'),('cmlxuq8am005qcfrc22xgwyn2','cmlxuq8ai005icfrcththy2wz','296-gtb','296 GTB','296 GTB','coupe',3,'2026-02-22 14:37:15.262'),('cmlxuq8an005scfrcx8lnfucv','cmlxuq8ai005icfrcththy2wz','f8','F8','F8','coupe',4,'2026-02-22 14:37:15.263'),('cmlxuq8ao005ucfrcwvsaqlgp','cmlxuq8ai005icfrcththy2wz','portofino','Portofino','Portofino','cabrio',5,'2026-02-22 14:37:15.264'),('cmlxuq8ap005wcfrc0gx06ef4','cmlxuq8ai005icfrcththy2wz','488','488','488','coupe',6,'2026-02-22 14:37:15.265'),('cmlxuq8ap005ycfrcq0pdpnb9','cmlxuq8ai005icfrcththy2wz','f40','F40','F40','coupe',7,'2026-02-22 14:37:15.266'),('cmlxuq8aq0061cfrcdxdwqurr','cmlxuq8aq005zcfrcz6uqdwp9','500','500','500','hatchback',0,'2026-02-22 14:37:15.267'),('cmlxuq8ar0063cfrcmvvtmb9i','cmlxuq8aq005zcfrcz6uqdwp9','panda','Panda','Panda','hatchback',1,'2026-02-22 14:37:15.267'),('cmlxuq8as0065cfrcf0pqpt3c','cmlxuq8aq005zcfrcz6uqdwp9','tipo','Tipo','Tipo','hatchback',2,'2026-02-22 14:37:15.268'),('cmlxuq8at0067cfrcmmuwzf21','cmlxuq8aq005zcfrcz6uqdwp9','500x','500X','500X','suv',3,'2026-02-22 14:37:15.269'),('cmlxuq8au006acfrc1or6xl5y','cmlxuq8at0068cfrc9mt8mkqf','civic','Civic','Civic','hatchback',0,'2026-02-22 14:37:15.270'),('cmlxuq8av006ccfrccqnbxsmo','cmlxuq8at0068cfrc9mt8mkqf','jazz','Jazz','Jazz','hatchback',1,'2026-02-22 14:37:15.271'),('cmlxuq8av006ecfrcfbdyt9by','cmlxuq8at0068cfrc9mt8mkqf','hr-v','HR-V','HR-V','suv',2,'2026-02-22 14:37:15.272'),('cmlxuq8aw006gcfrcj74yu5ff','cmlxuq8at0068cfrc9mt8mkqf','cr-v','CR-V','CR-V','suv',3,'2026-02-22 14:37:15.273'),('cmlxuq8ax006icfrcceq31hii','cmlxuq8at0068cfrc9mt8mkqf','accord','Accord','Accord','sedan',4,'2026-02-22 14:37:15.273'),('cmlxuq8ax006kcfrci0z6ie7o','cmlxuq8at0068cfrc9mt8mkqf','nsx','NSX','NSX','coupe',5,'2026-02-22 14:37:15.274'),('cmlxuq8az006ncfrcl0gfmd3g','cmlxuq8ay006lcfrc61hbpxxw','i20','i20','i20','hatchback',0,'2026-02-22 14:37:15.275'),('cmlxuq8az006pcfrcjbem6vle','cmlxuq8ay006lcfrc61hbpxxw','i30','i30','i30','hatchback',1,'2026-02-22 14:37:15.276'),('cmlxuq8b0006rcfrcvhqagiw2','cmlxuq8ay006lcfrc61hbpxxw','tucson','Tucson','Tucson','suv',2,'2026-02-22 14:37:15.276'),('cmlxuq8b1006tcfrc9gzdrvg0','cmlxuq8ay006lcfrc61hbpxxw','kona','Kona','Kona','suv',3,'2026-02-22 14:37:15.277'),('cmlxuq8b1006vcfrcf8do4bck','cmlxuq8ay006lcfrc61hbpxxw','ioniq-5','Ioniq 5','Ioniq 5','suv',4,'2026-02-22 14:37:15.278'),('cmlxuq8b2006xcfrc1ftldl3y','cmlxuq8ay006lcfrc61hbpxxw','ioniq-6','Ioniq 6','Ioniq 6','sedan',5,'2026-02-22 14:37:15.278'),('cmlxuq8b30070cfrc2gle3sfw','cmlxuq8b2006ycfrc08az16iv','j7','J7','J7','suv',0,'2026-02-22 14:37:15.279'),('cmlxuq8b40072cfrcwmscfcl7','cmlxuq8b2006ycfrc08az16iv','j8','J8','J8','suv',1,'2026-02-22 14:37:15.280'),('cmlxuq8b50075cfrchasffnd6','cmlxuq8b40073cfrccitcdeq9','f-pace','F-Pace','F-Pace','suv',0,'2026-02-22 14:37:15.281'),('cmlxuq8b50077cfrc0uubfpku','cmlxuq8b40073cfrccitcdeq9','e-pace','E-Pace','E-Pace','suv',1,'2026-02-22 14:37:15.282'),('cmlxuq8b60079cfrchvukpjws','cmlxuq8b40073cfrccitcdeq9','i-pace','I-Pace','I-Pace','suv',2,'2026-02-22 14:37:15.282'),('cmlxuq8b6007bcfrclwhzctpi','cmlxuq8b40073cfrccitcdeq9','xe','XE','XE','sedan',3,'2026-02-22 14:37:15.283'),('cmlxuq8b7007dcfrcn37ak1um','cmlxuq8b40073cfrccitcdeq9','xf','XF','XF','sedan',4,'2026-02-22 14:37:15.283'),('cmlxuq8b8007fcfrc67seym7w','cmlxuq8b40073cfrccitcdeq9','f-type','F-Type','F-Type','coupe',5,'2026-02-22 14:37:15.284'),('cmlxuq8b9007icfrcawn956yc','cmlxuq8b8007gcfrcvs5ym8y2','wrangler','Wrangler','Wrangler','suv',0,'2026-02-22 14:37:15.285'),('cmlxuq8b9007kcfrccl94zyos','cmlxuq8b8007gcfrcvs5ym8y2','renegade','Renegade','Renegade','suv',1,'2026-02-22 14:37:15.286'),('cmlxuq8ba007mcfrc3ju55ot8','cmlxuq8b8007gcfrcvs5ym8y2','compass','Compass','Compass','suv',2,'2026-02-22 14:37:15.286'),('cmlxuq8bb007ocfrcu1vuyyu1','cmlxuq8b8007gcfrcvs5ym8y2','grand-cherokee','Grand Cherokee','Grand Cherokee','suv',3,'2026-02-22 14:37:15.287'),('cmlxuq8bc007rcfrcngbqcbex','cmlxuq8bb007pcfrcsxg2j4jc','picanto','Picanto','Picanto','hatchback',0,'2026-02-22 14:37:15.288'),('cmlxuq8bd007tcfrc4vssqps3','cmlxuq8bb007pcfrcsxg2j4jc','rio','Rio','Rio','hatchback',1,'2026-02-22 14:37:15.289'),('cmlxuq8bd007vcfrcjvh7eqdo','cmlxuq8bb007pcfrcsxg2j4jc','ceed','Ceed','Ceed','hatchback',2,'2026-02-22 14:37:15.290'),('cmlxuq8be007xcfrca5104rt0','cmlxuq8bb007pcfrcsxg2j4jc','sportage','Sportage','Sportage','suv',3,'2026-02-22 14:37:15.290'),('cmlxuq8be007zcfrc5h7ywzwg','cmlxuq8bb007pcfrcsxg2j4jc','niro','Niro','Niro','suv',4,'2026-02-22 14:37:15.291'),('cmlxuq8bf0081cfrcsykg1edp','cmlxuq8bb007pcfrcsxg2j4jc','ev6','EV6','EV6','suv',5,'2026-02-22 14:37:15.291'),('cmlxuq8bg0084cfrcel4l39as','cmlxuq8bf0082cfrcmgvifylb','gemera','Gemera','Gemera','sedan',0,'2026-02-22 14:37:15.292'),('cmlxuq8bg0086cfrcoc9htrgh','cmlxuq8bf0082cfrcmgvifylb','regera','Regera','Regera','coupe',1,'2026-02-22 14:37:15.293'),('cmlxuq8bh0088cfrc2lh0s2u1','cmlxuq8bf0082cfrcmgvifylb','jesko','Jesko','Jesko','coupe',2,'2026-02-22 14:37:15.293'),('cmlxuq8bi008bcfrcbgth3h5u','cmlxuq8bh0089cfrc2ei0pqiq','urus','Urus','Urus','suv',0,'2026-02-22 14:37:15.294'),('cmlxuq8bj008dcfrc3n8cqagv','cmlxuq8bh0089cfrc2ei0pqiq','huracan','Huracan','Huracan','coupe',1,'2026-02-22 14:37:15.295'),('cmlxuq8bj008fcfrctxonbmjl','cmlxuq8bh0089cfrc2ei0pqiq','revuelto','Revuelto','Revuelto','coupe',2,'2026-02-22 14:37:15.296'),('cmlxuq8bk008hcfrc2as8e0qr','cmlxuq8bh0089cfrc2ei0pqiq','aventador','Aventador','Aventador','coupe',3,'2026-02-22 14:37:15.296'),('cmlxuq8bl008kcfrchbz10d2g','cmlxuq8bk008icfrcct5py3fb','emira','Emira','Emira','coupe',0,'2026-02-22 14:37:15.297'),('cmlxuq8bl008mcfrc9ih153s3','cmlxuq8bk008icfrcct5py3fb','eletre','Eletre','Eletre','suv',1,'2026-02-22 14:37:15.298'),('cmlxuq8bm008ocfrce9y6y6rg','cmlxuq8bk008icfrcct5py3fb','evija','Evija','Evija','coupe',2,'2026-02-22 14:37:15.299'),('cmlxuq8bn008qcfrculfpmfdg','cmlxuq8bk008icfrcct5py3fb','elise','Elise','Elise','coupe',3,'2026-02-22 14:37:15.299'),('cmlxuq8bn008scfrcpduyjl8a','cmlxuq8bk008icfrcct5py3fb','exige','Exige','Exige','coupe',4,'2026-02-22 14:37:15.300'),('cmlxuq8bo008vcfrc99pogy0b','cmlxuq8bo008tcfrcpncymrf3','ghibli','Ghibli','Ghibli','sedan',0,'2026-02-22 14:37:15.301'),('cmlxuq8bp008xcfrcku15o63n','cmlxuq8bo008tcfrcpncymrf3','quattroporte','Quattroporte','Quattroporte','sedan',1,'2026-02-22 14:37:15.301'),('cmlxuq8bp008zcfrcez1d368b','cmlxuq8bo008tcfrcpncymrf3','levante','Levante','Levante','suv',2,'2026-02-22 14:37:15.302'),('cmlxuq8bq0091cfrc6tbfjojt','cmlxuq8bo008tcfrcpncymrf3','grecale','Grecale','Grecale','suv',3,'2026-02-22 14:37:15.302'),('cmlxuq8bq0093cfrcvpl2wjey','cmlxuq8bo008tcfrcpncymrf3','mc20','MC20','MC20','coupe',4,'2026-02-22 14:37:15.303'),('cmlxuq8br0096cfrcldrzjep9','cmlxuq8br0094cfrc7a13z849','senna','Senna','Senna','coupe',0,'2026-02-22 14:37:15.304'),('cmlxuq8bs0098cfrctpfcq7ch','cmlxuq8br0094cfrc7a13z849','720s','720S','720S','coupe',1,'2026-02-22 14:37:15.304'),('cmlxuq8bs009acfrc138q0qnu','cmlxuq8br0094cfrc7a13z849','artura','Artura','Artura','coupe',2,'2026-02-22 14:37:15.305'),('cmlxuq8bt009ccfrc8gezu7a9','cmlxuq8br0094cfrc7a13z849','gt','GT','GT','coupe',3,'2026-02-22 14:37:15.305'),('cmlxuq8bu009ecfrckv5872en','cmlxuq8br0094cfrc7a13z849','765lt','765LT','765LT','coupe',4,'2026-02-22 14:37:15.306'),('cmlxuq8bv009hcfrcuhxwpcfz','cmlxuq8bu009fcfrcvbaxcn4k','cooper','Cooper','Cooper','hatchback',0,'2026-02-22 14:37:15.307'),('cmlxuq8bv009jcfrcdmj9jxwo','cmlxuq8bu009fcfrcvbaxcn4k','countryman','Countryman','Countryman','suv',1,'2026-02-22 14:37:15.308'),('cmlxuq8bw009lcfrce812t02x','cmlxuq8bu009fcfrcvbaxcn4k','clubman','Clubman','Clubman','wagon',2,'2026-02-22 14:37:15.308'),('cmlxuq8bx009ocfrc2t4t751w','cmlxuq8bw009mcfrcy83yhvoy','outlander','Outlander','Outlander','suv',0,'2026-02-22 14:37:15.309'),('cmlxuq8bx009qcfrc8yycxkbx','cmlxuq8bw009mcfrcy83yhvoy','asx','ASX','ASX','suv',1,'2026-02-22 14:37:15.310'),('cmlxuq8by009scfrckgwya3tz','cmlxuq8bw009mcfrcy83yhvoy','eclipse-cross','Eclipse Cross','Eclipse Cross','suv',2,'2026-02-22 14:37:15.310'),('cmlxuq8bz009ucfrcb910bez0','cmlxuq8bw009mcfrcy83yhvoy','space-star','Space Star','Space Star','hatchback',3,'2026-02-22 14:37:15.311'),('cmlxuq8c0009xcfrcoqnb6fx6','cmlxuq8bz009vcfrcitd4otrf','micra','Micra','Micra','hatchback',0,'2026-02-22 14:37:15.312'),('cmlxuq8c0009zcfrcjzetrntl','cmlxuq8bz009vcfrcitd4otrf','qashqai','Qashqai','Qashqai','suv',1,'2026-02-22 14:37:15.313'),('cmlxuq8c100a1cfrczpwp9bbv','cmlxuq8bz009vcfrcitd4otrf','juke','Juke','Juke','suv',2,'2026-02-22 14:37:15.313'),('cmlxuq8c100a3cfrcbugz2qrt','cmlxuq8bz009vcfrcitd4otrf','leaf','Leaf','Leaf','hatchback',3,'2026-02-22 14:37:15.314'),('cmlxuq8c200a5cfrc6q9ku16s','cmlxuq8bz009vcfrcitd4otrf','x-trail','X-Trail','X-Trail','suv',4,'2026-02-22 14:37:15.314'),('cmlxuq8c300a7cfrcp09wadtw','cmlxuq8bz009vcfrcitd4otrf','z','Z','Z','coupe',5,'2026-02-22 14:37:15.315'),('cmlxuq8c400aacfrctnt75qg1','cmlxuq8c300a8cfrcnng1eg76','huayra','Huayra','Huayra','coupe',0,'2026-02-22 14:37:15.316'),('cmlxuq8c400accfrc3k9jmo33','cmlxuq8c300a8cfrcnng1eg76','utopia','Utopia','Utopia','coupe',1,'2026-02-22 14:37:15.317'),('cmlxuq8c500afcfrcakghfm0c','cmlxuq8c500adcfrcoih4w69l','polestar-2','Polestar 2','Polestar 2','sedan',0,'2026-02-22 14:37:15.318'),('cmlxuq8c600ahcfrc2buxzyr2','cmlxuq8c500adcfrcoih4w69l','polestar-3','Polestar 3','Polestar 3','suv',1,'2026-02-22 14:37:15.318'),('cmlxuq8c700ajcfrcmzv42k5a','cmlxuq8c500adcfrcoih4w69l','polestar-4','Polestar 4','Polestar 4','suv',2,'2026-02-22 14:37:15.319'),('cmlxuq8c800amcfrc60n8zsyo','cmlxuq8c700akcfrcjbevz8n3','911','911','911','coupe',0,'2026-02-22 14:37:15.320'),('cmlxuq8c800aocfrcr97ro2lc','cmlxuq8c700akcfrcjbevz8n3','cayenne','Cayenne','Cayenne','suv',1,'2026-02-22 14:37:15.321'),('cmlxuq8c900aqcfrch94tkl83','cmlxuq8c700akcfrcjbevz8n3','macan','Macan','Macan','suv',2,'2026-02-22 14:37:15.321'),('cmlxuq8c900ascfrckijbm6bl','cmlxuq8c700akcfrcjbevz8n3','taycan','Taycan','Taycan','sedan',3,'2026-02-22 14:37:15.322'),('cmlxuq8ca00aucfrct0evts09','cmlxuq8c700akcfrcjbevz8n3','panamera','Panamera','Panamera','sedan',4,'2026-02-22 14:37:15.322'),('cmlxuq8ca00awcfrcykdxumhy','cmlxuq8c700akcfrcjbevz8n3','cayman','Cayman','Cayman','coupe',5,'2026-02-22 14:37:15.323'),('cmlxuq8cb00azcfrc78ars5xz','cmlxuq8cb00axcfrc5nb2hxsm','nevera','Nevera','Nevera','coupe',0,'2026-02-22 14:37:15.324'),('cmlxuq8cc00b2cfrct1jnu22r','cmlxuq8cc00b0cfrc7x2d7mz5','ghost','Ghost','Ghost','sedan',0,'2026-02-22 14:37:15.325'),('cmlxuq8cd00b4cfrcbccl3khm','cmlxuq8cc00b0cfrc7x2d7mz5','wraith','Wraith','Wraith','coupe',1,'2026-02-22 14:37:15.325'),('cmlxuq8cd00b6cfrc16akiuff','cmlxuq8cc00b0cfrc7x2d7mz5','cullinan','Cullinan','Cullinan','suv',2,'2026-02-22 14:37:15.326'),('cmlxuq8ce00b8cfrc6a1rag01','cmlxuq8cc00b0cfrc7x2d7mz5','spectre','Spectre','Spectre','coupe',3,'2026-02-22 14:37:15.326'),('cmlxuq8cf00bacfrco1lu8h3y','cmlxuq8cc00b0cfrc7x2d7mz5','phantom','Phantom','Phantom','sedan',4,'2026-02-22 14:37:15.327'),('cmlxuq8cg00bdcfrcndtm1ucq','cmlxuq8cf00bbcfrclei82q6u','75','75','75','sedan',0,'2026-02-22 14:37:15.328'),('cmlxuq8cg00bfcfrcvc5lwm8v','cmlxuq8cf00bbcfrclei82q6u','25','25','25','hatchback',1,'2026-02-22 14:37:15.329'),('cmlxuq8ch00bhcfrcbvz12k21','cmlxuq8cf00bbcfrclei82q6u','45','45','45','sedan',2,'2026-02-22 14:37:15.329'),('cmlxuq8ci00bkcfrc2newelib','cmlxuq8ch00bicfrc9v2874l7','ibiza','Ibiza','Ibiza','hatchback',0,'2026-02-22 14:37:15.330'),('cmlxuq8cj00bmcfrc0t3au65a','cmlxuq8ch00bicfrc9v2874l7','leon','Leon','Leon','hatchback',1,'2026-02-22 14:37:15.331'),('cmlxuq8cj00bocfrciq8jw1b7','cmlxuq8ch00bicfrc9v2874l7','arona','Arona','Arona','suv',2,'2026-02-22 14:37:15.332'),('cmlxuq8ck00bqcfrch6yd87aq','cmlxuq8ch00bicfrc9v2874l7','ateca','Ateca','Ateca','suv',3,'2026-02-22 14:37:15.332'),('cmlxuq8ck00bscfrc3zva2mx4','cmlxuq8ch00bicfrc9v2874l7','tarraco','Tarraco','Tarraco','suv',4,'2026-02-22 14:37:15.333'),('cmlxuq8cl00bvcfrcy7fw9bvo','cmlxuq8cl00btcfrccd1150z7','fabia','Fabia','Fabia','hatchback',0,'2026-02-22 14:37:15.334'),('cmlxuq8cm00bxcfrc9egimprk','cmlxuq8cl00btcfrccd1150z7','octavia','Octavia','Octavia','sedan',1,'2026-02-22 14:37:15.334'),('cmlxuq8cm00bzcfrch3q965ga','cmlxuq8cl00btcfrccd1150z7','superb','Superb','Superb','sedan',2,'2026-02-22 14:37:15.335'),('cmlxuq8cn00c1cfrc8rs77rf2','cmlxuq8cl00btcfrccd1150z7','kamiq','Kamiq','Kamiq','suv',3,'2026-02-22 14:37:15.335'),('cmlxuq8cn00c3cfrczounjtni','cmlxuq8cl00btcfrccd1150z7','karoq','Karoq','Karoq','suv',4,'2026-02-22 14:37:15.336'),('cmlxuq8co00c5cfrc5m20vob5','cmlxuq8cl00btcfrccd1150z7','kodiaq','Kodiaq','Kodiaq','suv',5,'2026-02-22 14:37:15.336'),('cmlxuq8co00c7cfrcm21q3lwt','cmlxuq8cl00btcfrccd1150z7','enyaq','Enyaq','Enyaq','suv',6,'2026-02-22 14:37:15.337'),('cmlxuq8cp00cacfrc4f0ntzb0','cmlxuq8cp00c8cfrci0e41a0q','fortwo','Fortwo','Fortwo','hatchback',0,'2026-02-22 14:37:15.338'),('cmlxuq8cq00cccfrclax7mwiz','cmlxuq8cp00c8cfrci0e41a0q','forfour','Forfour','Forfour','hatchback',1,'2026-02-22 14:37:15.338'),('cmlxuq8cr00cecfrc4d30yk45','cmlxuq8cp00c8cfrci0e41a0q','1','#1','#1','suv',2,'2026-02-22 14:37:15.339'),('cmlxuq8cr00cgcfrcxmcrmr2o','cmlxuq8cp00c8cfrci0e41a0q','3','#3','#3','suv',3,'2026-02-22 14:37:15.340'),('cmlxuq8cs00cjcfrcqoxavfl1','cmlxuq8cs00chcfrckrita4yz','c8','C8','C8','coupe',0,'2026-02-22 14:37:15.340'),('cmlxuq8ct00cmcfrcy8448ga2','cmlxuq8ct00ckcfrc5rov2n6j','impreza','Impreza','Impreza','hatchback',0,'2026-02-22 14:37:15.341'),('cmlxuq8ct00cocfrcpfpgn3dj','cmlxuq8ct00ckcfrc5rov2n6j','outback','Outback','Outback','wagon',1,'2026-02-22 14:37:15.342'),('cmlxuq8cu00cqcfrckw7bgho6','cmlxuq8ct00ckcfrc5rov2n6j','forester','Forester','Forester','suv',2,'2026-02-22 14:37:15.342'),('cmlxuq8cu00cscfrco8ac85tw','cmlxuq8ct00ckcfrc5rov2n6j','xv','XV','XV','suv',3,'2026-02-22 14:37:15.343'),('cmlxuq8cv00cucfrc0rw8enil','cmlxuq8ct00ckcfrc5rov2n6j','brz','BRZ','BRZ','coupe',4,'2026-02-22 14:37:15.344'),('cmlxuq8cw00cxcfrcvij1v42u','cmlxuq8cw00cvcfrcmsrgty7b','yaris','Yaris','Yaris','hatchback',0,'2026-02-22 14:37:15.345'),('cmlxuq8cx00czcfrc1123s0y6','cmlxuq8cw00cvcfrcmsrgty7b','corolla','Corolla','Corolla','sedan',1,'2026-02-22 14:37:15.345'),('cmlxuq8cx00d1cfrcnywglclh','cmlxuq8cw00cvcfrcmsrgty7b','rav4','RAV4','RAV4','suv',2,'2026-02-22 14:37:15.346'),('cmlxuq8cy00d3cfrc8jilh7qp','cmlxuq8cw00cvcfrcmsrgty7b','c-hr','C-HR','C-HR','suv',3,'2026-02-22 14:37:15.346'),('cmlxuq8cz00d5cfrcv5jdmg8r','cmlxuq8cw00cvcfrcmsrgty7b','aygo','Aygo','Aygo','hatchback',4,'2026-02-22 14:37:15.347'),('cmlxuq8cz00d7cfrczydv5poj','cmlxuq8cw00cvcfrcmsrgty7b','bz4x','bZ4X','bZ4X','suv',5,'2026-02-22 14:37:15.348'),('cmlxuq8d000dacfrc0yrpfhbg','cmlxuq8d000d8cfrccy1lomwc','v40','V40','V40','hatchback',0,'2026-02-22 14:37:15.349'),('cmlxuq8d100dccfrcwaqc53pz','cmlxuq8d000d8cfrccy1lomwc','v60','V60','V60','wagon',1,'2026-02-22 14:37:15.349'),('cmlxuq8d100decfrcrqg5m24g','cmlxuq8d000d8cfrccy1lomwc','xc40','XC40','XC40','suv',2,'2026-02-22 14:37:15.350'),('cmlxuq8d200dgcfrcndf6gbcv','cmlxuq8d000d8cfrccy1lomwc','xc60','XC60','XC60','suv',3,'2026-02-22 14:37:15.350'),('cmlxuq8d200dicfrcsyirsusl','cmlxuq8d000d8cfrccy1lomwc','xc90','XC90','XC90','suv',4,'2026-02-22 14:37:15.351'),('cmlxuq8d300dkcfrc7vzj5vqa','cmlxuq8d000d8cfrccy1lomwc','ex30','EX30','EX30','suv',5,'2026-02-22 14:37:15.351'),('cmlxuq8d400dncfrcpw5d2o0g','cmlxuq8d300dlcfrcehibwpv0','001','001','001','hatchback',0,'2026-02-22 14:37:15.353'),('cmlxuq8d500dpcfrcnwf2oqhm','cmlxuq8d300dlcfrcehibwpv0','009','009','009','mpv',1,'2026-02-22 14:37:15.353'),('cmlxuq8d500drcfrcul0wb0gi','cmlxuq8d300dlcfrcehibwpv0','x','X','X','suv',2,'2026-02-22 14:37:15.354'),('cmlxuq8d600ducfrcwme8b6kg','cmlxuq8d600dscfrcf3upvei0','tsr','TSR','TSR','coupe',0,'2026-02-22 14:37:15.355'),('cmlxuq8d700dwcfrc5lmwocu2','cmlxuq8d600dscfrcf3upvei0','st1','ST1','ST1','coupe',1,'2026-02-22 14:37:15.356');
/*!40000 ALTER TABLE `Model` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Spot`
--

DROP TABLE IF EXISTS `Spot`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Spot` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `modelId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `photoPath` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` int DEFAULT NULL,
  `location` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `latitude` double DEFAULT NULL,
  `longitude` double DEFAULT NULL,
  `hasWrapStickers` tinyint(1) NOT NULL DEFAULT '0',
  `color` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bodyType` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dateSpotted` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `notes` text COLLATE utf8mb4_unicode_ci,
  `isFeatured` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Spot_userId_idx` (`userId`),
  KEY `Spot_modelId_idx` (`modelId`),
  KEY `Spot_userId_isFeatured_idx` (`userId`,`isFeatured`),
  CONSTRAINT `Spot_modelId_fkey` FOREIGN KEY (`modelId`) REFERENCES `Model` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Spot_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Spot`
--

LOCK TABLES `Spot` WRITE;
/*!40000 ALTER TABLE `Spot` DISABLE KEYS */;
INSERT INTO `Spot` VALUES ('cmlwjq6450001sqcnsrd4vqid','cmlwi2yu00000ppmilrbwmsyz','cmlwj0a7j003y131d7il56ha0','/uploads/1771692090398-pz9vay4i.jpeg',2025,'Wijk Bij Duurstede',NULL,NULL,0,'Blauw',NULL,'2026-02-21 16:41:30.485',NULL,1,'2026-02-21 16:41:30.485'),('cmlwnk7jm000382j201qorj0t','cmlwk62yi0006sqcnpdbqs5qo','cmlwi07eh001aywo5477u40kq','/uploads/1771698530864-kiprrd2y.webp',2020,'Online',NULL,NULL,0,'Grijs',NULL,'2026-02-21 18:28:50.866',NULL,0,'2026-02-21 18:28:50.867'),('cmlwqtjdg0005r4u5ssa0dv68','cmlwk62yi0006sqcnpdbqs5qo','cmlwi07fb002aywo5yesdkxbs','/uploads/1771704004945-6c6f0ulq.jpg',2025,'Online',NULL,NULL,0,'Grijs',NULL,'2026-02-21 20:00:04.948',NULL,0,'2026-02-21 20:00:04.948'),('cmlwqzvcx0009r4u505397vwt','cmlwk62yi0006sqcnpdbqs5qo','cmlwi07fn002qywo5dsep0us6','/uploads/1771704300415-i8h7lok3.jpg',NULL,NULL,NULL,NULL,0,'Black',NULL,'2026-02-21 20:05:00.417',NULL,0,'2026-02-21 20:05:00.418'),('cmlxoj6ze0005j4ktjeen9gyb','cmlwi2yu00000ppmilrbwmsyz','cmlwj0a7j003w131d435slhcm','/uploads/1771760627955-w8d921vq.jpeg',2025,'France',NULL,NULL,0,'Wit',NULL,'2026-02-22 11:43:49.273','70th',0,'2026-02-22 11:43:49.274'),('cmlxorsds0007j4kt8d4v6m4a','cmlwi2yu00000ppmilrbwmsyz','cmlwi07ec0014ywo5g4q5zsqe','/uploads/1771761029924-0r2xs7t5.jpeg',2022,'Wijk bij Duurstede',NULL,NULL,0,'Wit',NULL,'2026-02-22 11:50:30.256','NMA',0,'2026-02-22 11:50:30.257'),('cmlxv240400011dxgbj7dryp4','cmlwi2yu00000ppmilrbwmsyz','cmlxuq8br0096cfrcldrzjep9','/uploads/1771771587886-7srzae9u.jpeg',NULL,'Parijs',NULL,NULL,0,NULL,NULL,'2026-02-22 14:46:29.572',NULL,0,'2026-02-22 14:46:29.573'),('cmlxv5s02000f1dxgjyjnw359','cmlwi2yu00000ppmilrbwmsyz','cmlwijh2x003ro5rodo1sisvl','/uploads/1771771759608-xjmvqlf2.jpeg',NULL,'Amerongen',NULL,NULL,0,'Blauw',NULL,'2026-02-22 14:49:20.641',NULL,0,'2026-02-22 14:49:20.642'),('cmlxx6gg7000h1dxg3zc88atc','cmlwi2yu00000ppmilrbwmsyz','cmlxuq8bn008scfrcpduyjl8a','/uploads/1771775147507-rtn5co8m.jpeg',2008,NULL,NULL,NULL,0,'Gulf Livery',NULL,'2026-02-22 15:45:51.558','Cup 260',0,'2026-02-22 15:45:51.559'),('cmlxx8qsk000l1dxgjkk4y0qo','cmlwi2yu00000ppmilrbwmsyz','cmlxuq88j000vcfrc4dytgv18','/uploads/1771775254404-3vootjsu.jpeg',NULL,'Amerongen',NULL,NULL,0,'Blauw',NULL,'2026-02-22 15:47:38.275',NULL,0,'2026-02-22 15:47:38.276'),('cmlxxads4000n1dxg0t1glkbp','cmlwi2yu00000ppmilrbwmsyz','cmlxuq8c500afcfrcakghfm0c','/uploads/1771775334095-h54y0nkp.jpeg',2023,'Amerongen',NULL,NULL,0,'Grijs',NULL,'2026-02-22 15:48:54.724',NULL,0,'2026-02-22 15:48:54.725'),('cmlxxvho500011e8wisq3x0xz','cmlwi2yu00000ppmilrbwmsyz','cmlxuq89y004ncfrc8s532oy5','/uploads/1771776319128-f2cjeyrk.jpg',NULL,NULL,NULL,NULL,0,'Grijs',NULL,'2026-02-22 16:05:19.541','Q',0,'2026-02-22 16:05:19.541');
/*!40000 ALTER TABLE `Spot` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `User`
--

DROP TABLE IF EXISTS `User`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `User` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatarUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isPremium` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `username` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`),
  UNIQUE KEY `User_username_key` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `User`
--

LOCK TABLES `User` WRITE;
/*!40000 ALTER TABLE `User` DISABLE KEYS */;
INSERT INTO `User` VALUES ('cmlwi2yu00000ppmilrbwmsyz','rubenfonteijne@gmail.com','$2a$10$zpehmFiZM8N1wjj5AxrhT.o2HxY22vDjCZNSYFwIGRCvFze6YU8I6','Ruben','/uploads/1771702858836-aj8wxybc.jpg',0,'2026-02-21 15:55:28.345','2026-02-22 10:57:18.296','ruben'),('cmlwk62yi0006sqcnpdbqs5qo','ruben@newmarketingagency.com','$2a$10$qwq2nUOtxZLSwK9x0jizi.VO9O.6YNFlJzGJM5rq/kasqiMfCF5AO','Ruben',NULL,0,'2026-02-21 16:53:52.891','2026-02-22 10:57:56.549','rubennma');
/*!40000 ALTER TABLE `User` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `UserAchievement`
--

DROP TABLE IF EXISTS `UserAchievement`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `UserAchievement` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `achievementId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `unlockedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `UserAchievement_userId_achievementId_key` (`userId`,`achievementId`),
  KEY `UserAchievement_userId_idx` (`userId`),
  KEY `UserAchievement_achievementId_fkey` (`achievementId`),
  CONSTRAINT `UserAchievement_achievementId_fkey` FOREIGN KEY (`achievementId`) REFERENCES `Achievement` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `UserAchievement_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `UserAchievement`
--

LOCK TABLES `UserAchievement` WRITE;
/*!40000 ALTER TABLE `UserAchievement` DISABLE KEYS */;
INSERT INTO `UserAchievement` VALUES ('cmlwjq64a0003sqcn7igmu1v8','cmlwi2yu00000ppmilrbwmsyz','cmlwi07g8003nywo5d1qyzo3d','2026-02-21 16:41:30.490'),('cmlwjqqgl0005sqcnvb33mgc5','cmlwi2yu00000ppmilrbwmsyz','cmlwi07gp003vywo5su7sz4kt','2026-02-21 16:41:56.854'),('cmlwnk7jr000582j2hsvuv0ls','cmlwk62yi0006sqcnpdbqs5qo','cmlwi07g8003nywo5d1qyzo3d','2026-02-21 18:28:50.871'),('cmlxx6ggg000j1dxg9mt8sof9','cmlwi2yu00000ppmilrbwmsyz','cmlwi07gf003rywo5y1mewkq7','2026-02-22 15:45:51.569');
/*!40000 ALTER TABLE `UserAchievement` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-22 19:20:02
