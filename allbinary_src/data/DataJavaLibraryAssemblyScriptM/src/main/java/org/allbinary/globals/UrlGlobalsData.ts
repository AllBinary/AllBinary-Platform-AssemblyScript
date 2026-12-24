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
// package org.allbinary.globals

@global export class UrlGlobalsData extends JObject {

    jclassName(): string {
        return "org.allbinary.globals.UrlGlobalsData";
    }
    @lazy static readonly NAME: string | null = "URLGLOBALS_NAME";
    @lazy static readonly WEBAPPPATH: string | null = "URLGLOBALS_WEBAPPPATH";
    @lazy static readonly TESTINGMODE: string | null = "URLGLOBALS_TESTINGMODE";
    @lazy static readonly TESTINGHTMLPATH: string | null = "URLGLOBALS_TESTINGHTMLPATH";
    @lazy static readonly MAINPATH: string | null = "URLGLOBALS_MAINPATH";
    

    jinit_UrlGlobalsData_0(): UrlGlobalsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

