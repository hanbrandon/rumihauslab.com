# 🗄️ Appwrite Database Schema Guide

This document outlines the required collections and attributes for the RumiHaus Lab platform. Use this as a reference when migrating or setting up a new environment.

## 1. Stations Collection

Used for storing partner locations and branch information.

| Attribute    | Type   | Size | Required | Description                   |
| :----------- | :----- | :--- | :------- | :---------------------------- |
| **name**     | String | 255  | Yes      | Name of the station           |
| **phone**    | String | 50   | Yes      | Contact phone number          |
| **address**  | String | 512  | Yes      | Full physical address         |
| **location** | String | 100  | Yes      | Region/City name              |
| **imageUrl** | String | 1024 | No       | Link to the branch thumbnail  |
| **lat**      | Double | -    | Yes      | Latitude for map positioning  |
| **lng**      | Double | -    | Yes      | Longitude for map positioning |
| **rating**   | Double | -    | No       | Average rating (0.0 to 5.0)   |

---

## 2. Users Collection

Used for storing extended staff/personnel profile data.

| Attribute     | Type   | Size | Required | Description                   |
| :------------ | :----- | :--- | :------- | :---------------------------- |
| **name**      | String | 255  | Yes      | Full name                     |
| **email**     | String | 255  | Yes      | Official email address        |
| **role**      | String | 50   | Yes      | User role (ADMIN 또는 USER)   |
| **createdAt** | String | 50   | Yes      | Timestamp of account creation |

---

## 🛡️ Important: Permissions

For each collection, ensure the following permissions are set in the **Settings** tab:

1. **Role**: Any (또는 All Users)
2. **Permissions**: Create, Read, Update, Delete (체크해 주세요)

## 📁 Storage Buckets

Create a bucket named `Lab_Assets` to store uploaded images.

- **Bucket ID**: `.env` 파일의 `NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID`와 일치해야 합니다.
- **Permissions**: `Any` 또는 `All Users`에게 `Read`, `Create` 권한을 부여하세요.
