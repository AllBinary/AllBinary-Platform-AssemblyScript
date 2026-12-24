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
// package org.allbinary.business.context.modules.storefront.statistics.users

@global export class StoreFrontUsersStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefront.statistics.users.StoreFrontUsersStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StoreFrontUsersStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); StoreFrontUsersStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StoreFrontUsersStatisticsData.jclinitDone = true;
        StoreFrontUsersStatisticsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StoreFrontUsersStatisticsData | null = null;
    static get instance(): StoreFrontUsersStatisticsData | null {
        StoreFrontUsersStatisticsData.jclinit();
        return StoreFrontUsersStatisticsData.jv_instance;
    }
    static set instance(value: StoreFrontUsersStatisticsData | null) {
        StoreFrontUsersStatisticsData.jclinit();
        StoreFrontUsersStatisticsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StoreFrontUsersStatisticsData.jv_instance = new StoreFrontUsersStatisticsData().jinit_StoreFrontUsersStatisticsData_0();
    }
    NAME: string | null = null;
    NUMBEROFUSERS: string | null = null;

    jfields_StoreFrontUsersStatisticsData(): void {
    this.NAME = "STOREFRONT_USERS_STATISTICS_NAME";
    this.NUMBEROFUSERS = "STOREFRONT_USERS_STATISTICS_NUMBER_OF_USERS";
    }
    

    jinit_StoreFrontUsersStatisticsData_0(): StoreFrontUsersStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StoreFrontUsersStatisticsData();
        return this;
    }
    

    static getInstance(): StoreFrontUsersStatisticsData | null {
        return StoreFrontUsersStatisticsData.instance;
    }
}

