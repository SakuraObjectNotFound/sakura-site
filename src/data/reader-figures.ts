import aiFigures from './ai-figures.json';
import energy from './energy-figures.json';
export type Frame=[string,string,string,string];
export const diagrams:Record<string,Frame[]>={
 ...aiFigures as Record<string,Frame[]>,
 ...energy as Record<string,Frame[]>,
 'trace-a-loop':[
    ['10 元','开门，第一位顾客还没来。','10 coins','Open the drawer before the first sale.'],
    ['15 元','收 5 元。在这里交卷，后面两笔就没了。','15 coins','Add 5. Return here and skip the next two.'],
    ['13 元','找出 2 元，余额减少。','13 coins','Give 2 back in change.'],
    ['17 元','最后收 4 元，打烊交账。','17 coins','Add 4. Close for the day.']
 ],
 'record-and-reset':[
    ['连赢两局','当前 2，最高 2。','Two wins','Current 2, best 2.'],
    ['输一局','当前 0，最高 2。','Loss','Current 0, best 2.'],
    ['又赢一局','当前 1，最高 2。','Win again','Current 1, best 2.'],
    ['最后一局输','当前 0，最高 2。','Final loss','Current 0, best 2.']
 ],
 'set-and-position':[
    ['来宾册','42 登记两遍，仍只占一格。','Guest book','Two entries for 42 take one slot.'],
    ['座位 0','51 没有登记。','Seat 0','51 is absent from the book.'],
    ['座位 1','查到 42，座位号和胸牌号不同。','Seat 1','42 is listed. Seat and badge differ.'],
    ['座位 2','83 也没登记。','Seat 2','83 is absent too.']
 ],
 'js-data-first':[
    ['4 张票','8、8、5、2，补印件也占位置。','4 tickets','8, 8, 5, 2. Reprints take space.'],
    ['3 个座位','8、5、2。相同号码合并。','3 seats','8, 5, 2. Merge copies of one ID.'],
    ['取错属性','在集合上取 length 得到 undefined。','Wrong property','Reading length on this set gives undefined.'],
    ['NaN','用它做除数，没有可用的百分比。','NaN','Division by that value gives no usable percentage.']
 ],
};
