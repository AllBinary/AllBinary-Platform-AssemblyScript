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
// package org.allbinary.data.tree.dom

@global export class DomData extends JObject {

    jclassName(): string {
        return "org.allbinary.data.tree.dom.DomData";
    }
    @lazy static readonly ID: string | null = "id";
    @lazy static readonly CHILD: string | null = "child";
    @lazy static readonly NAME: string | null = "name";
    @lazy static readonly VALUE: string | null = "value";
    @lazy static readonly INDEX: string | null = "index";
    

    jinit_DomData_0(): DomData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

