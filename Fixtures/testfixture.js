import {test,expect} from '@playwright/test';
let random=Math.floor(Math.random() * 1000);
let id=Math.floor(Math.random() * 15);
export const coustomertests=test.extend({
    testdata:{
        id:id,
        Bussname:`test bussiness ${random}`,
        username:`testuser ${random}`,
        email:`testuser ${random}@example.com`,
        password:'Password123',
        confirmPassword:'Password123' }
    })