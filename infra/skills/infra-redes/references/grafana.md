# Grafana

- Fonte Zabbix: plugin `alexanderzobnin-zabbix-app` (habilitar o app depois de instalar), data source com URL `https://zabbix/api_jsonrpc.php` e usuário de API somente leitura (token criado pelo dono).
- Prometheus: data source com URL do Prometheus; consultas em PromQL. Para hosts Linux, `node_exporter` + painel da comunidade "Node Exporter Full" (ID 1860).
- Variáveis de painel (`$host`, `$grupo`) em vez de um painel por equipamento. Tipo *Query* lendo da fonte.
- Unidades e limites: configure *Unit* (bps, %, bytes) e *Thresholds* no painel; não converta na consulta.
- Provisionamento como código: `provisioning/datasources/*.yaml` e `provisioning/dashboards/*.yaml` apontando para pasta com JSON. Exportar painel: *Share > Export > Save to file* (marque "export for sharing externally" para trocar IDs por variáveis).
- Alertas unificados: regra + *contact point* + *notification policy*. Evite duplicar alertas que o Zabbix já envia.
- Docker: volume para `/var/lib/grafana`, senão perde tudo no update.
