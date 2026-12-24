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
// package org.allbinary.logic.communication.log.config.type

@global export class LogConfigType extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigType";
    }
    name: string | null = null;
    description: string | null = null;

    jfields_LogConfigType(): void {
    
    
    }
    

    jinit_LogConfigType_2(name: string | null, description: string | null): LogConfigType {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogConfigType();
        this.name = name;
        this.description = description;
        return this;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    getDescription(): string | null {
        return this.description;
    }
    

    setName(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.name = value;
    }
    

    setDescription(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.description = value;
    }
}

