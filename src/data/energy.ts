export const tracks = [
 {key:'storage',zh:'储能设备',en:'Storage systems',cn:'先认铭牌和电表，分清功率、电量与可用时长。',detail:'Read a nameplate and a meter. Tell power, energy and duration apart.'},
 {key:'cloud',zh:'储能云平台',en:'Energy storage cloud',cn:'跟着一条 MQTT 消息，看数据怎样到达报表。',detail:'Follow an MQTT message from a sensor to a report.'},
 {key:'market',zh:'电力交易',en:'Power markets',cn:'拿一张模拟账单，追到合同、计量和当地规则。',detail:'Trace a sample bill back to a contract, a meter and local rules.'},
] as const;
export function energyPart(slug:string) {
  const m=/^energy-(storage|cloud|market)-(\d\d)-/.exec(slug);
  return m?{key:m[1],number:Number(m[2]),id:m[1]+'-'+m[2]}:undefined;
}
