drop database if exists car_rental;

create database car_rental;
use car_rental;

-- create table
create table users (
	id varchar(255) not null primary key,
    fullName varchar(50) not null ,
    userName varchar(50) not null ,
    email varchar(100) not null,
    phone varchar(11) not null,
    address varchar(255) not null,
    cccd varchar(20) not null,
    role int,
    hash_pwd varchar(255) not null,
    createdAt timestamp,
    updatedAt timestamp
	
);

create table menu (
	id varchar(255) not null  primary key,
    title varchar(100) ,
	slug varchar(255) ,
    createdAt timestamp,
    updatedAt timestamp
   
);

create table categories (
	id varchar(255) not null  primary key,
    title varchar(100) ,
	slug varchar(255),
    createdAt timestamp,
    updatedAt timestamp
   
);

create table brands  (
	id varchar(255) not null  primary key,
    title varchar(100) ,
   thumbnail varchar(255),
    createdAt timestamp,
    updatedAt timestamp
   
);



create table cars (
	id varchar(255) not null  primary key,
    title varchar(100) ,
    content text,
    description text,
    price decimal(10,2),
    so_cho int,
    thumbnail varchar(255) not null,
    type_car varchar(50),
    cate_id varchar(255),
    brand_id varchar(255),
    status int,
    createdAt timestamp,
    updatedAt timestamp,
	 constraint car_fk_cate foreign key (cate_id) references categories(id),
     constraint car_fk_brand foreign key (brand_id) references brands(id)
);

create table bookings  (
	id varchar(255) not null  primary key,
	car_id varchar(255),
    user_id varchar(255),
    start_date timestamp,
    end_date timestamp,
    total_amount decimal(10,2),
    status int,
	
    createdAt timestamp,
    updatedAt timestamp,
     constraint booking_fk_car foreign key (car_id) references cars(id),
     constraint booking_fk_user foreign key (user_id) references users(id)
   
);

CREATE TABLE payments (
  id varchar(255) not null PRIMARY KEY,
  booking_id varchar(255),
  amount DECIMAL(10,2),
  method int,
  payment_date TIMESTAMP ,
  status int,
   constraint pay_fk_booking foreign key (booking_id) references bookings(id)
);

CREATE TABLE invoices (
  id varchar(255) not null PRIMARY KEY,
  booking_id varchar(255),
  pdf_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   constraint invoi_fk_booking foreign key (booking_id) references bookings(id)
);

create table carImages  (
	id varchar(255) not null  primary key,
	id_car varchar(255),
	thumbnail varchar(255),
    createdAt timestamp,
    updatedAt timestamp,
	constraint thumbnail_fk_car foreign key (id_car) references cars(id)
);

create table banners  (
	id varchar(255) not null  primary key,
    title varchar(100) ,
	thumbnail varchar(255),
    createdAt timestamp,
    updatedAt timestamp
   
);
