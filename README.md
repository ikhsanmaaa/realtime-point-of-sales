# Cafe App – Realtime Point of Sales (POS)

A realtime Point of Sales (POS) web application built using Next.js and Supabase Realtime.  
This project simulates a modern cafe ordering system with live order updates, payment gateway integration, and interactive seat-based ordering.

Live Demo: https://rpos.ikhsanma.my.id/

## login info
- email: webdevproject01@gmail.com
- password: admin1
---

##  Features

- Interactive seat-based ordering system (built with @xyflow/react)
- Realtime order updates using Supabase Realtime
- Create and manage customer orders
- Payment integration using Midtrans
- Sales dashboard with order analytics
- Live synchronization of transaction data

---

## Tech Stack

**Frontend & Framework**
- Next.js (React)
- React
- TypeScript

**Backend & Database**
- Supabase
- Supabase Realtime

**Payment Integration**
- Midtrans Payment Gateway

**Visualization & UI**
- @xyflow/react
- Chart-based analytics
- shadcn

**Deployment**
- Podman (rootless) + Quadlet di satu VPS Oracle Cloud
- Caddy sebagai reverse proxy dengan TLS otomatis (Let's Encrypt)
- Image dibangun lokal, dijalankan sebagai systemd user service

---

## What I Learned

- Implementing realtime data synchronization
- Integrating third-party payment gateway (Midtrans)
- Managing application state in a transactional system
- Designing interactive UI with seat-layout logic
- Structuring scalable Next.js project architecture

---

## Notes

This project was built to simulate a real-world POS system and to deepen my understanding of realtime web applications and payment integrations.

##Architecture Overview
<img width="1365" height="598" alt="image" src="https://github.com/user-attachments/assets/224a8c92-1d20-48ae-a105-e7e861762e99" />

<img width="1365" height="601" alt="image" src="https://github.com/user-attachments/assets/ba2a2f89-a70d-44ce-b394-85834f8a7ce0" />

<img width="1365" height="597" alt="image" src="https://github.com/user-attachments/assets/c2a64016-6a88-4ecf-9177-e01c1a60c527" />

<img width="1365" height="596" alt="image" src="https://github.com/user-attachments/assets/ce6d49e8-ab57-4339-9925-61a97a826c77" />

<img width="1365" height="600" alt="image" src="https://github.com/user-attachments/assets/8330b161-3542-4359-b3ce-ad9a9c480e84" />

<img width="1365" height="606" alt="image" src="https://github.com/user-attachments/assets/c8b2b870-6e13-43b4-99e4-5a4e664c7da4" />

<img width="1365" height="648" alt="image" src="https://github.com/user-attachments/assets/12e51131-8196-4f44-9da7-27678a6bb233" />
