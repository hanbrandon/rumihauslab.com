const { Client, Databases, Permission, Role } = require('node-appwrite');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
const StationsID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID;
const UsersID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID;

async function ensureCollection(id, name) {
  try {
    await databases.getCollection(DatabaseID, id);
    console.log(`ℹ️  [${name}] 컬렉션이 이미 존재합니다.`);
  } catch (e) {
    console.log(`🚀 [${name}] 컬렉션 생성 중... (ID: ${id})`);
    await databases.createCollection(DatabaseID, id, name, [
      Permission.read(Role.any()),
      Permission.create(Role.any()),
      Permission.update(Role.any()),
      Permission.delete(Role.any()),
    ]);
    console.log(`✅ [${name}] 컬렉션 및 기본 권한 설정 완료`);
  }
}

async function setup() {
  console.log('🚀 인프라 자동 구축을 시작합니다...');

  if (!process.env.APPWRITE_API_KEY) {
    console.error('❌ .env 파일에 APPWRITE_API_KEY가 없습니다!');
    return;
  }

  // 1. 컬렉션 존재 확인 및 생성
  await ensureCollection(UsersID, 'Users');
  await ensureCollection(StationsID, 'Stations');

  // 2. Users 속성
  console.log('\n--- [Users] 속성 생성 중 ---');
  const userAttrs = [
    { key: 'name', type: 'string', size: 255, req: true },
    { key: 'email', type: 'string', size: 255, req: true },
    { key: 'role', type: 'string', size: 50, req: true },
    { key: 'createdAt', type: 'string', size: 100, req: true },
  ];

  for (const attr of userAttrs) {
    try {
      await databases.createStringAttribute(DatabaseID, UsersID, attr.key, attr.size, attr.req);
      console.log(`✅ [Users] ${attr.key} 생성 명령 전송`);
    } catch (e) {
      console.log(`⚠️  [Users] ${attr.key} 건너뜀`);
    }
  }

  // 3. Stations 속성
  console.log('\n--- [Stations] 속성 생성 중 ---');
  const stationAttrs = [
    { key: 'name', type: 'string', size: 255, req: true },
    { key: 'phone', type: 'string', size: 50, req: true },
    { key: 'address', type: 'string', size: 512, req: true },
    { key: 'location', type: 'string', size: 100, req: true },
    { key: 'imageUrl', type: 'string', size: 1024, req: false },
    { key: 'lat', type: 'float', req: true },
    { key: 'lng', type: 'float', req: true },
    { key: 'rating', type: 'float', req: false },
  ];

  for (const attr of stationAttrs) {
    try {
      if (attr.type === 'string') {
        await databases.createStringAttribute(
          DatabaseID,
          StationsID,
          attr.key,
          attr.size,
          attr.req,
        );
      } else {
        await databases.createFloatAttribute(DatabaseID, StationsID, attr.key, attr.req);
      }
      console.log(`✅ [Stations] ${attr.key} 생성 명령 전송`);
    } catch (e) {
      console.log(`⚠️  [Stations] ${attr.key} 건너뜀`);
    }
  }

  console.log('\n🎉 인프라 구축이 완료되었습니다!');
  console.log('콘솔에서 속성들이 "Available"로 바뀔 때까지 잠시만 기다려 주세요.');
}

setup();
