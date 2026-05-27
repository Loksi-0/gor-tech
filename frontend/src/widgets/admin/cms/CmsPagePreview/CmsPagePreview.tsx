import styles from './CmsPagePreview.module.scss'

const CmsPagePreview = () => {
  return (
    <div className={styles.preview}>
      <h4>Превью внешнего вида сайта</h4>
      <iframe
        className={styles.preview__iframe}
        id='cms-iframe'
        src='/'
        sandbox='allow-same-origin'
      ></iframe>
      <iframe
        className={styles.preview__iframe}
        id='cms-cities-iframe'
        src='/cities'
        sandbox='allow-same-origin'
      ></iframe>
    </div>
  )
}

export default CmsPagePreview
