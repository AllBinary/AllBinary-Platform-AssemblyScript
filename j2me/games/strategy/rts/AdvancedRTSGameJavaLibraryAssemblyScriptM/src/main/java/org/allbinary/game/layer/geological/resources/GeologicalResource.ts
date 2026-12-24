/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.geological.resources

@global export class GeologicalResource extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalResource";
    }
    total: i32 = 0;
    initTotal: i32 = 0;

    jfields_GeologicalResource(): void {
    this.total = 0;
    
    }
    

    jinit_GeologicalResource_1(initTotal: i32): GeologicalResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeologicalResource();
        this.initTotal = initTotal;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.setTotal(this.initTotal); if (JThrowable.pending !== null) return;
    }
    

    add(value: i32): void {
        if (JThrowable.pending !== null) return;
        let max_: i32 = JInteger.MAX_VALUE;
        if (this.getTotal() + value > max_) { if (JThrowable.pending !== null) return;
            this.setTotal(max_); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.setTotal(this.getTotal() + value); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    remove(value: i32): void {
        if (JThrowable.pending !== null) return;
        if (this.getTotal() - value < 0) { if (JThrowable.pending !== null) return;
            this.setTotal(0); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.setTotal(this.getTotal() - value); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getTotal(): i32 {
        return this.total;
    }
    

    setTotal(total: i32): void {
        if (JThrowable.pending !== null) return;
        this.total = total;
    }
}

