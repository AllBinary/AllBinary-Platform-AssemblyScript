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
// package org.allbinary.business.user.commerce.money.payment.gateway

@global export class PaymentGatewayData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.commerce.money.payment.gateway.PaymentGatewayData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PaymentGatewayData.jclinitDone) return;
        const jsaved = JThrowable.take(); PaymentGatewayData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PaymentGatewayData.jclinitDone = true;
        PaymentGatewayData.jclinit_ID(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_NAME(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_VALUE(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_MODE(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SERVERPROTOCOL(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SERVER(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SERVERPORT(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SERVERPATH(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_TESTPROTOCOL(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_TESTSERVER(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_TESTPORT(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_TESTPATH(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_TIMEOUT(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYPROTOCOL(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYSERVER(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYPATH(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYUSERNAME(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYPASSWORD(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYPORT(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_PROXYTIMEOUT(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL1(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL2(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL3(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL4(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL5(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL6(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL7(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL8(); if (JThrowable.pending !== null) return;
        PaymentGatewayData.jclinit_SPECIAL9(); if (JThrowable.pending !== null) return;
    }
    static readonly CRYPTNUM: i32 = 5;
    @lazy static jv_ID: PaymentGatewayData | null = null;
    static get ID(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_ID;
    }
    static set ID(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_ID = value;
    }
    static jclinit_ID(): void {
        PaymentGatewayData.jv_ID = new PaymentGatewayData().jinit_PaymentGatewayData_1("PAYMENTGATEWAY_ID");
    }
    @lazy static jv_NAME: PaymentGatewayData | null = null;
    static get NAME(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_NAME;
    }
    static set NAME(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_NAME = value;
    }
    static jclinit_NAME(): void {
        PaymentGatewayData.jv_NAME = new PaymentGatewayData().jinit_PaymentGatewayData_1("PAYMENTGATEWAY_NAME");
    }
    @lazy static jv_VALUE: PaymentGatewayData | null = null;
    static get VALUE(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_VALUE;
    }
    static set VALUE(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_VALUE = value;
    }
    static jclinit_VALUE(): void {
        PaymentGatewayData.jv_VALUE = new PaymentGatewayData().jinit_PaymentGatewayData_1("PAYMENTGATEWAY_VALUE");
    }
    @lazy static jv_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE: PaymentGatewayData | null = null;
    static get PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE;
    }
    static set PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE = value;
    }
    static jclinit_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE(): void {
        PaymentGatewayData.jv_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE = new PaymentGatewayData().jinit_PaymentGatewayData_1("PAYMENTGATEWAY_PAYMENTTRANSACTIONINTERFACEFACTORYINTERFACE");
    }
    @lazy static jv_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE: PaymentGatewayData | null = null;
    static get PAYMENTPROCESSORINTERFACEFACTORYINTERFACE(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE;
    }
    static set PAYMENTPROCESSORINTERFACEFACTORYINTERFACE(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE = value;
    }
    static jclinit_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE(): void {
        PaymentGatewayData.jv_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE = new PaymentGatewayData().jinit_PaymentGatewayData_1("PAYMENTGATEWAY_PAYMENTPROCESSORINTERFACEFACTORYINTERFACE");
    }
    @lazy static jv_MODE: PaymentGatewayData | null = null;
    static get MODE(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_MODE;
    }
    static set MODE(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_MODE = value;
    }
    static jclinit_MODE(): void {
        PaymentGatewayData.jv_MODE = new PaymentGatewayData().jinit_PaymentGatewayData_1("MODE");
    }
    @lazy static jv_SERVERPROTOCOL: PaymentGatewayData | null = null;
    static get SERVERPROTOCOL(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SERVERPROTOCOL;
    }
    static set SERVERPROTOCOL(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SERVERPROTOCOL = value;
    }
    static jclinit_SERVERPROTOCOL(): void {
        PaymentGatewayData.jv_SERVERPROTOCOL = new PaymentGatewayData().jinit_PaymentGatewayData_1("SERVERPROTOCOL");
    }
    @lazy static jv_SERVER: PaymentGatewayData | null = null;
    static get SERVER(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SERVER;
    }
    static set SERVER(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SERVER = value;
    }
    static jclinit_SERVER(): void {
        PaymentGatewayData.jv_SERVER = new PaymentGatewayData().jinit_PaymentGatewayData_1("SERVER");
    }
    @lazy static jv_SERVERPORT: PaymentGatewayData | null = null;
    static get SERVERPORT(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SERVERPORT;
    }
    static set SERVERPORT(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SERVERPORT = value;
    }
    static jclinit_SERVERPORT(): void {
        PaymentGatewayData.jv_SERVERPORT = new PaymentGatewayData().jinit_PaymentGatewayData_1("SERVERPORT");
    }
    @lazy static jv_SERVERPATH: PaymentGatewayData | null = null;
    static get SERVERPATH(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SERVERPATH;
    }
    static set SERVERPATH(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SERVERPATH = value;
    }
    static jclinit_SERVERPATH(): void {
        PaymentGatewayData.jv_SERVERPATH = new PaymentGatewayData().jinit_PaymentGatewayData_1("SERVERPATH");
    }
    @lazy static jv_TESTPROTOCOL: PaymentGatewayData | null = null;
    static get TESTPROTOCOL(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_TESTPROTOCOL;
    }
    static set TESTPROTOCOL(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_TESTPROTOCOL = value;
    }
    static jclinit_TESTPROTOCOL(): void {
        PaymentGatewayData.jv_TESTPROTOCOL = new PaymentGatewayData().jinit_PaymentGatewayData_1("TESTSERVERPROTOCOL");
    }
    @lazy static jv_TESTSERVER: PaymentGatewayData | null = null;
    static get TESTSERVER(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_TESTSERVER;
    }
    static set TESTSERVER(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_TESTSERVER = value;
    }
    static jclinit_TESTSERVER(): void {
        PaymentGatewayData.jv_TESTSERVER = new PaymentGatewayData().jinit_PaymentGatewayData_1("TESTSERVER");
    }
    @lazy static jv_TESTPORT: PaymentGatewayData | null = null;
    static get TESTPORT(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_TESTPORT;
    }
    static set TESTPORT(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_TESTPORT = value;
    }
    static jclinit_TESTPORT(): void {
        PaymentGatewayData.jv_TESTPORT = new PaymentGatewayData().jinit_PaymentGatewayData_1("TESTPORT");
    }
    @lazy static jv_TESTPATH: PaymentGatewayData | null = null;
    static get TESTPATH(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_TESTPATH;
    }
    static set TESTPATH(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_TESTPATH = value;
    }
    static jclinit_TESTPATH(): void {
        PaymentGatewayData.jv_TESTPATH = new PaymentGatewayData().jinit_PaymentGatewayData_1("TESTSERVERPATH");
    }
    @lazy static jv_TIMEOUT: PaymentGatewayData | null = null;
    static get TIMEOUT(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_TIMEOUT;
    }
    static set TIMEOUT(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_TIMEOUT = value;
    }
    static jclinit_TIMEOUT(): void {
        PaymentGatewayData.jv_TIMEOUT = new PaymentGatewayData().jinit_PaymentGatewayData_1("TIMEOUT");
    }
    @lazy static jv_PROXYPROTOCOL: PaymentGatewayData | null = null;
    static get PROXYPROTOCOL(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYPROTOCOL;
    }
    static set PROXYPROTOCOL(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYPROTOCOL = value;
    }
    static jclinit_PROXYPROTOCOL(): void {
        PaymentGatewayData.jv_PROXYPROTOCOL = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYPROTOCOL");
    }
    @lazy static jv_PROXYSERVER: PaymentGatewayData | null = null;
    static get PROXYSERVER(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYSERVER;
    }
    static set PROXYSERVER(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYSERVER = value;
    }
    static jclinit_PROXYSERVER(): void {
        PaymentGatewayData.jv_PROXYSERVER = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYSERVER");
    }
    @lazy static jv_PROXYPATH: PaymentGatewayData | null = null;
    static get PROXYPATH(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYPATH;
    }
    static set PROXYPATH(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYPATH = value;
    }
    static jclinit_PROXYPATH(): void {
        PaymentGatewayData.jv_PROXYPATH = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYPATH");
    }
    @lazy static jv_PROXYUSERNAME: PaymentGatewayData | null = null;
    static get PROXYUSERNAME(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYUSERNAME;
    }
    static set PROXYUSERNAME(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYUSERNAME = value;
    }
    static jclinit_PROXYUSERNAME(): void {
        PaymentGatewayData.jv_PROXYUSERNAME = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYUSERNAME");
    }
    @lazy static jv_PROXYPASSWORD: PaymentGatewayData | null = null;
    static get PROXYPASSWORD(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYPASSWORD;
    }
    static set PROXYPASSWORD(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYPASSWORD = value;
    }
    static jclinit_PROXYPASSWORD(): void {
        PaymentGatewayData.jv_PROXYPASSWORD = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYPASSWORD");
    }
    @lazy static jv_PROXYPORT: PaymentGatewayData | null = null;
    static get PROXYPORT(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYPORT;
    }
    static set PROXYPORT(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYPORT = value;
    }
    static jclinit_PROXYPORT(): void {
        PaymentGatewayData.jv_PROXYPORT = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYPORT");
    }
    @lazy static jv_PROXYTIMEOUT: PaymentGatewayData | null = null;
    static get PROXYTIMEOUT(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_PROXYTIMEOUT;
    }
    static set PROXYTIMEOUT(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_PROXYTIMEOUT = value;
    }
    static jclinit_PROXYTIMEOUT(): void {
        PaymentGatewayData.jv_PROXYTIMEOUT = new PaymentGatewayData().jinit_PaymentGatewayData_1("PROXYTIMEOUT");
    }
    @lazy static jv_SPECIAL1: PaymentGatewayData | null = null;
    static get SPECIAL1(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL1;
    }
    static set SPECIAL1(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL1 = value;
    }
    static jclinit_SPECIAL1(): void {
        PaymentGatewayData.jv_SPECIAL1 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL1");
    }
    @lazy static jv_SPECIAL2: PaymentGatewayData | null = null;
    static get SPECIAL2(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL2;
    }
    static set SPECIAL2(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL2 = value;
    }
    static jclinit_SPECIAL2(): void {
        PaymentGatewayData.jv_SPECIAL2 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL2");
    }
    @lazy static jv_SPECIAL3: PaymentGatewayData | null = null;
    static get SPECIAL3(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL3;
    }
    static set SPECIAL3(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL3 = value;
    }
    static jclinit_SPECIAL3(): void {
        PaymentGatewayData.jv_SPECIAL3 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL3");
    }
    @lazy static jv_SPECIAL4: PaymentGatewayData | null = null;
    static get SPECIAL4(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL4;
    }
    static set SPECIAL4(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL4 = value;
    }
    static jclinit_SPECIAL4(): void {
        PaymentGatewayData.jv_SPECIAL4 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL4");
    }
    @lazy static jv_SPECIAL5: PaymentGatewayData | null = null;
    static get SPECIAL5(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL5;
    }
    static set SPECIAL5(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL5 = value;
    }
    static jclinit_SPECIAL5(): void {
        PaymentGatewayData.jv_SPECIAL5 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL5");
    }
    @lazy static jv_SPECIAL6: PaymentGatewayData | null = null;
    static get SPECIAL6(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL6;
    }
    static set SPECIAL6(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL6 = value;
    }
    static jclinit_SPECIAL6(): void {
        PaymentGatewayData.jv_SPECIAL6 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL6");
    }
    @lazy static jv_SPECIAL7: PaymentGatewayData | null = null;
    static get SPECIAL7(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL7;
    }
    static set SPECIAL7(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL7 = value;
    }
    static jclinit_SPECIAL7(): void {
        PaymentGatewayData.jv_SPECIAL7 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL7");
    }
    @lazy static jv_SPECIAL8: PaymentGatewayData | null = null;
    static get SPECIAL8(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL8;
    }
    static set SPECIAL8(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL8 = value;
    }
    static jclinit_SPECIAL8(): void {
        PaymentGatewayData.jv_SPECIAL8 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL8");
    }
    @lazy static jv_SPECIAL9: PaymentGatewayData | null = null;
    static get SPECIAL9(): PaymentGatewayData | null {
        PaymentGatewayData.jclinit();
        return PaymentGatewayData.jv_SPECIAL9;
    }
    static set SPECIAL9(value: PaymentGatewayData | null) {
        PaymentGatewayData.jclinit();
        PaymentGatewayData.jv_SPECIAL9 = value;
    }
    static jclinit_SPECIAL9(): void {
        PaymentGatewayData.jv_SPECIAL9 = new PaymentGatewayData().jinit_PaymentGatewayData_1("SPECIAL9");
    }
    key: string | null = null;

    jfields_PaymentGatewayData(): void {
    
    }
    

    jinit_PaymentGatewayData_1(value: string | null): PaymentGatewayData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PaymentGatewayData();
        this.key = value;
        return this;
    }
    

    toString(): string | null {
        return this.key;
    }
}

