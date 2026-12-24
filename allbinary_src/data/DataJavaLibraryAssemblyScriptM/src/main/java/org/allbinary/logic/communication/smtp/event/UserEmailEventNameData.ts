/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.logic.communication.smtp.event
// import java.util.HashMap
// import org.allbinary.business.user.commerce.inventory.order.OrderHistoryData
// import org.allbinary.logic.StdUtil

@global export class UserEmailEventNameData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.smtp.event.UserEmailEventNameData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UserEmailEventNameData.jclinitDone) return;
        const jsaved = JThrowable.take(); UserEmailEventNameData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UserEmailEventNameData.jclinitDone = true;
        UserEmailEventNameData.jclinit_userNameEvenNameHashMap(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_nextId(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_INSTALLER(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_EXCEPTION(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_LOGGEDEXCEPTION(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ERROR(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_OUTOFMEMORY(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ADMINGENERATINGSTATICPAGES(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STOREERROROCCURRED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STOREOUTOFMEMORY(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STORECREATED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STOREOPENED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STORECLOSED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_STOREGENERATINGSTATICPAGES(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_PRODUCTISOUT(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_PRODUCTISAVAILABLE(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_PRODUCTISOLD(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_PRODUCTISONSALE(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_PRODUCTSALEISOVER(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ORDERPREPROCESSING(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ORDERPROCESSING(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ORDERCANCELLED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ORDERPARTIALLYSHIPPED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_ORDERSHIPPED(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_QUOTEREQUEST(); if (JThrowable.pending !== null) return;
        UserEmailEventNameData.jclinit_NEWPASSWORD(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_userNameEvenNameHashMap: JHashMap | null = null;
    static get userNameEvenNameHashMap(): JHashMap | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_userNameEvenNameHashMap;
    }
    static set userNameEvenNameHashMap(value: JHashMap | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_userNameEvenNameHashMap = value;
    }
    static jclinit_userNameEvenNameHashMap(): void {
        UserEmailEventNameData.jv_userNameEvenNameHashMap = jnp<StdUtil | null>(StdUtil.getInstance()).createHashMap();
    }
    @lazy static jv_nextId: i32 = 0;
    static get nextId(): i32 {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_nextId;
    }
    static set nextId(value: i32) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_nextId = value;
    }
    static jclinit_nextId(): void {
        UserEmailEventNameData.jv_nextId = 0;
    }
    @lazy static jv_INSTALLER: UserEmailEventNameData | null = null;
    static get INSTALLER(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_INSTALLER;
    }
    static set INSTALLER(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_INSTALLER = value;
    }
    static jclinit_INSTALLER(): void {
        UserEmailEventNameData.jv_INSTALLER = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Installer");
    }
    @lazy static jv_EXCEPTION: UserEmailEventNameData | null = null;
    static get EXCEPTION(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_EXCEPTION;
    }
    static set EXCEPTION(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_EXCEPTION = value;
    }
    static jclinit_EXCEPTION(): void {
        UserEmailEventNameData.jv_EXCEPTION = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Exception");
    }
    @lazy static jv_LOGGEDEXCEPTION: UserEmailEventNameData | null = null;
    static get LOGGEDEXCEPTION(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_LOGGEDEXCEPTION;
    }
    static set LOGGEDEXCEPTION(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_LOGGEDEXCEPTION = value;
    }
    static jclinit_LOGGEDEXCEPTION(): void {
        UserEmailEventNameData.jv_LOGGEDEXCEPTION = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Logged Exception");
    }
    @lazy static jv_ERROR: UserEmailEventNameData | null = null;
    static get ERROR(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ERROR;
    }
    static set ERROR(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ERROR = value;
    }
    static jclinit_ERROR(): void {
        UserEmailEventNameData.jv_ERROR = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Error");
    }
    @lazy static jv_OUTOFMEMORY: UserEmailEventNameData | null = null;
    static get OUTOFMEMORY(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_OUTOFMEMORY;
    }
    static set OUTOFMEMORY(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_OUTOFMEMORY = value;
    }
    static jclinit_OUTOFMEMORY(): void {
        UserEmailEventNameData.jv_OUTOFMEMORY = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Out Of Memory Error");
    }
    @lazy static jv_ADMINGENERATINGSTATICPAGES: UserEmailEventNameData | null = null;
    static get ADMINGENERATINGSTATICPAGES(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ADMINGENERATINGSTATICPAGES;
    }
    static set ADMINGENERATINGSTATICPAGES(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ADMINGENERATINGSTATICPAGES = value;
    }
    static jclinit_ADMINGENERATINGSTATICPAGES(): void {
        UserEmailEventNameData.jv_ADMINGENERATINGSTATICPAGES = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Admin Generating Static Pages");
    }
    @lazy static jv_STOREERROROCCURRED: UserEmailEventNameData | null = null;
    static get STOREERROROCCURRED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STOREERROROCCURRED;
    }
    static set STOREERROROCCURRED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STOREERROROCCURRED = value;
    }
    static jclinit_STOREERROROCCURRED(): void {
        UserEmailEventNameData.jv_STOREERROROCCURRED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Error Occurred");
    }
    @lazy static jv_STOREOUTOFMEMORY: UserEmailEventNameData | null = null;
    static get STOREOUTOFMEMORY(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STOREOUTOFMEMORY;
    }
    static set STOREOUTOFMEMORY(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STOREOUTOFMEMORY = value;
    }
    static jclinit_STOREOUTOFMEMORY(): void {
        UserEmailEventNameData.jv_STOREOUTOFMEMORY = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Out Of Memory Error");
    }
    @lazy static jv_STORECREATED: UserEmailEventNameData | null = null;
    static get STORECREATED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STORECREATED;
    }
    static set STORECREATED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STORECREATED = value;
    }
    static jclinit_STORECREATED(): void {
        UserEmailEventNameData.jv_STORECREATED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Created");
    }
    @lazy static jv_STOREOPENED: UserEmailEventNameData | null = null;
    static get STOREOPENED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STOREOPENED;
    }
    static set STOREOPENED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STOREOPENED = value;
    }
    static jclinit_STOREOPENED(): void {
        UserEmailEventNameData.jv_STOREOPENED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Opened");
    }
    @lazy static jv_STORECLOSED: UserEmailEventNameData | null = null;
    static get STORECLOSED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STORECLOSED;
    }
    static set STORECLOSED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STORECLOSED = value;
    }
    static jclinit_STORECLOSED(): void {
        UserEmailEventNameData.jv_STORECLOSED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Closed");
    }
    @lazy static jv_STOREGENERATINGSTATICPAGES: UserEmailEventNameData | null = null;
    static get STOREGENERATINGSTATICPAGES(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_STOREGENERATINGSTATICPAGES;
    }
    static set STOREGENERATINGSTATICPAGES(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_STOREGENERATINGSTATICPAGES = value;
    }
    static jclinit_STOREGENERATINGSTATICPAGES(): void {
        UserEmailEventNameData.jv_STOREGENERATINGSTATICPAGES = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Store Generating Static Pages");
    }
    @lazy static jv_PRODUCTISOUT: UserEmailEventNameData | null = null;
    static get PRODUCTISOUT(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_PRODUCTISOUT;
    }
    static set PRODUCTISOUT(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_PRODUCTISOUT = value;
    }
    static jclinit_PRODUCTISOUT(): void {
        UserEmailEventNameData.jv_PRODUCTISOUT = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Product Is Out");
    }
    @lazy static jv_PRODUCTISAVAILABLE: UserEmailEventNameData | null = null;
    static get PRODUCTISAVAILABLE(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_PRODUCTISAVAILABLE;
    }
    static set PRODUCTISAVAILABLE(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_PRODUCTISAVAILABLE = value;
    }
    static jclinit_PRODUCTISAVAILABLE(): void {
        UserEmailEventNameData.jv_PRODUCTISAVAILABLE = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Product Is Available");
    }
    @lazy static jv_PRODUCTISOLD: UserEmailEventNameData | null = null;
    static get PRODUCTISOLD(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_PRODUCTISOLD;
    }
    static set PRODUCTISOLD(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_PRODUCTISOLD = value;
    }
    static jclinit_PRODUCTISOLD(): void {
        UserEmailEventNameData.jv_PRODUCTISOLD = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Product Is Old");
    }
    @lazy static jv_PRODUCTISONSALE: UserEmailEventNameData | null = null;
    static get PRODUCTISONSALE(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_PRODUCTISONSALE;
    }
    static set PRODUCTISONSALE(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_PRODUCTISONSALE = value;
    }
    static jclinit_PRODUCTISONSALE(): void {
        UserEmailEventNameData.jv_PRODUCTISONSALE = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Product Is On Sale");
    }
    @lazy static jv_PRODUCTSALEISOVER: UserEmailEventNameData | null = null;
    static get PRODUCTSALEISOVER(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_PRODUCTSALEISOVER;
    }
    static set PRODUCTSALEISOVER(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_PRODUCTSALEISOVER = value;
    }
    static jclinit_PRODUCTSALEISOVER(): void {
        UserEmailEventNameData.jv_PRODUCTSALEISOVER = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Product Sale Is Over");
    }
    @lazy static jv_ORDERPREPROCESSING: UserEmailEventNameData | null = null;
    static get ORDERPREPROCESSING(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ORDERPREPROCESSING;
    }
    static set ORDERPREPROCESSING(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ORDERPREPROCESSING = value;
    }
    static jclinit_ORDERPREPROCESSING(): void {
        UserEmailEventNameData.jv_ORDERPREPROCESSING = new UserEmailEventNameData().jinit_UserEmailEventNameData_1(OrderHistoryData.PREPROCESSING);
    }
    @lazy static jv_ORDERPROCESSING: UserEmailEventNameData | null = null;
    static get ORDERPROCESSING(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ORDERPROCESSING;
    }
    static set ORDERPROCESSING(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ORDERPROCESSING = value;
    }
    static jclinit_ORDERPROCESSING(): void {
        UserEmailEventNameData.jv_ORDERPROCESSING = new UserEmailEventNameData().jinit_UserEmailEventNameData_1(OrderHistoryData.PROCESSING);
    }
    @lazy static jv_ORDERCANCELLED: UserEmailEventNameData | null = null;
    static get ORDERCANCELLED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ORDERCANCELLED;
    }
    static set ORDERCANCELLED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ORDERCANCELLED = value;
    }
    static jclinit_ORDERCANCELLED(): void {
        UserEmailEventNameData.jv_ORDERCANCELLED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1(OrderHistoryData.CANCELLED);
    }
    @lazy static jv_ORDERPARTIALLYSHIPPED: UserEmailEventNameData | null = null;
    static get ORDERPARTIALLYSHIPPED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ORDERPARTIALLYSHIPPED;
    }
    static set ORDERPARTIALLYSHIPPED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ORDERPARTIALLYSHIPPED = value;
    }
    static jclinit_ORDERPARTIALLYSHIPPED(): void {
        UserEmailEventNameData.jv_ORDERPARTIALLYSHIPPED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1(OrderHistoryData.PARTIALLYSHIPPED);
    }
    @lazy static jv_ORDERSHIPPED: UserEmailEventNameData | null = null;
    static get ORDERSHIPPED(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_ORDERSHIPPED;
    }
    static set ORDERSHIPPED(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_ORDERSHIPPED = value;
    }
    static jclinit_ORDERSHIPPED(): void {
        UserEmailEventNameData.jv_ORDERSHIPPED = new UserEmailEventNameData().jinit_UserEmailEventNameData_1(OrderHistoryData.SHIPPED);
    }
    @lazy static jv_QUOTEREQUEST: UserEmailEventNameData | null = null;
    static get QUOTEREQUEST(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_QUOTEREQUEST;
    }
    static set QUOTEREQUEST(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_QUOTEREQUEST = value;
    }
    static jclinit_QUOTEREQUEST(): void {
        UserEmailEventNameData.jv_QUOTEREQUEST = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("Quote Request");
    }
    @lazy static jv_NEWPASSWORD: UserEmailEventNameData | null = null;
    static get NEWPASSWORD(): UserEmailEventNameData | null {
        UserEmailEventNameData.jclinit();
        return UserEmailEventNameData.jv_NEWPASSWORD;
    }
    static set NEWPASSWORD(value: UserEmailEventNameData | null) {
        UserEmailEventNameData.jclinit();
        UserEmailEventNameData.jv_NEWPASSWORD = value;
    }
    static jclinit_NEWPASSWORD(): void {
        UserEmailEventNameData.jv_NEWPASSWORD = new UserEmailEventNameData().jinit_UserEmailEventNameData_1("New Password");
    }
    eventNameId: i32 = 0;
    eventHandlerName: string | null = null;

    jfields_UserEmailEventNameData(): void {
    this.eventNameId = 0;
    
    }
    

    jinit_UserEmailEventNameData_1(eventHandlerName: string | null): UserEmailEventNameData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_UserEmailEventNameData();
        this.eventHandlerName = eventHandlerName;
        this.initNextId(); if (JThrowable.pending !== null) return this;
        UserEmailEventNameData.userNameEvenNameHashMap!.put(this.eventHandlerName, this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initNextId(): void {
        if (JThrowable.pending !== null) return;
        this.eventNameId = UserEmailEventNameData.nextId;
        UserEmailEventNameData.nextId++;
    }
    

    isEvent(userEmailEventNameString: string | null): bool {
        if (JThrowable.pending !== null) return false;
        return UserEmailEventNameData.userNameEvenNameHashMap!.containsKey(userEmailEventNameString);
    }
    

    static getInstance1(userEmailEventNameString: string | null): UserEmailEventNameData | null {
        if (JThrowable.pending !== null) return null;
        let userEmailEventNameData: UserEmailEventNameData | null = changetype<UserEmailEventNameData | null>(UserEmailEventNameData.userNameEvenNameHashMap!.get(userEmailEventNameString)); if (JThrowable.pending !== null) return null;
        if (userEmailEventNameData == null) {
            { JThrowable.raise(new JException().jinit_JException_0()); return null; }
        } else {
            return userEmailEventNameData;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    toString(): string | null {
        return this.eventHandlerName;
    }
}

